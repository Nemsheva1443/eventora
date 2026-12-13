import { createFileRoute, Navigate, Link } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchBookings, deleteBooking } from "../api/bookings";
import { useUser } from "@clerk/react";
import { fetchEvents, refreshEvents } from "../api/events";
import { useContext } from "react";
import { FavoritenContext } from "../context/Favoriten";
import { EventCard } from "../components/event.card";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { isLoaded, isSignedIn, user } = useUser();
  const { favoriten } = useContext(FavoritenContext);

  const queryClient = useQueryClient();

  const bookingsQuery = useQuery({
    queryKey: ["bookings"],
    queryFn: fetchBookings,
    enabled: isSignedIn === true,
  });

  const eventsQuery = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
    enabled: isSignedIn === true,
  });

  const stornierungMutation = useMutation({
    mutationFn: async ({ bookingId, event }: any) => {
      await deleteBooking(bookingId);

      await refreshEvents(event.id, event.FreiePlätze + 1);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["events"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },
  });

  function modalOeffnen(bookingId: string) {
    const modal = document.getElementById(
      `modal-${bookingId}`,
    ) as HTMLDialogElement | null;

    modal?.showModal();
  }

  function modalSchliessen(bookingId: string) {
    const modal = document.getElementById(
      `modal-${bookingId}`,
    ) as HTMLDialogElement | null;

    modal?.close();
  }

  if (!isLoaded) {
    return <p>Wird geladen</p>;
  }

  if (!isSignedIn) {
    return <Navigate to="/signin/$" />;
  }

  if (bookingsQuery.isPending || eventsQuery.isPending) {
    return <p>Buchungen und Veranstaltungen werden geladen.</p>;
  }

  if (bookingsQuery.isError || eventsQuery.isError) {
    return <p>Fehler beim Laden der Buchungen oder Veranstaltungen</p>;
  }

  const meineBuchungen = bookingsQuery.data.filter(
    (booking) => booking.userId === user.id,
  );

  const heute = new Date();

  const bevorstehendeBuchungen = meineBuchungen.filter((booking) => {
    const event = eventsQuery.data.find(
      (event) => event.id === booking.eventId,
    );

    if (!event) {
      return false;
    }

    const eventDatum = new Date(event.datum + "T" + event.uhrzeit);

    return eventDatum >= heute;
  });

  const vergangeneBuchungen = meineBuchungen.filter((booking) => {
    const event = eventsQuery.data.find(
      (event) => event.id === booking.eventId,
    );

    if (!event) {
      return false;
    }

    const eventDatum = new Date(event.datum + "T" + event.uhrzeit);

    return eventDatum < heute;
  });

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <p className="hero-edition">DEINE PERSÖNLICHE EVENTORA</p>

        <h1>Mein Dashboard</h1>

        <p>Deine besonderen Erlebnisse.</p>
      </div>

      <h2 id="buchungen">Meine Buchungen</h2>

      <p>Verwalte deine gebuchten Veranstaltungen.</p>

      {stornierungMutation.isSuccess && (
        <p className="success-message" role="status">
          ✓ Buchung erfolgreich storniert.
        </p>
      )}

      {stornierungMutation.isError && (
        <p className="error-message" role="alert">
          Fehler bei der Stornierung.
        </p>
      )}

      {meineBuchungen.length === 0 && (
        <div className="empty-state">
          <h3>Noch keine Buchungen</h3>

          <p>Entdecke Veranstaltungen, die zu dir passen.</p>

          <Link to="/" hash="veranstaltungen" className="empty-button">
            EVENTS ENTDECKEN
          </Link>
        </div>
      )}

      {meineBuchungen.length > 0 && (
        <>
          <h3>Bevorstehende Veranstaltungen</h3>

          {bevorstehendeBuchungen.length === 0 && (
            <p>Du hast keine bevorstehenden Veranstaltungen.</p>
          )}

          <div className="bookings-grid">
            {bevorstehendeBuchungen.map((booking) => {
              const event = eventsQuery.data.find(
                (event) => event.id === booking.eventId,
              );

              if (!event) {
                return null;
              }

              const datum = new Date(event.datum);

              const formatiertesDatum = datum.toLocaleDateString("de-DE");

              return (
                <div className="booking-card" key={booking.id}>
                  <img
                    className="booking-image"
                    src={event.image}
                    alt={event.titel}
                  />

                  <div className="booking-content">
                    <p className="event-kategorie">
                      {event.kategorie} · {event.Ort}
                    </p>

                    <h3>{event.titel}</h3>

                    <p>
                      {formatiertesDatum} · {event.uhrzeit} Uhr
                    </p>

                    <p>Ort: {event.Ort}</p>

                    <p>Veranstaltungsort: {event.veranstaltungsort}</p>

                    <p>Preis: {event.preis} €</p>

                    <p className="freie-plaetze">
                      Freie Plätze: {event.FreiePlätze}
                    </p>

                    <div className="booking-actions">
                      <Link
                        to="/dashboard/bookings/$bookingId"
                        params={{ bookingId: booking.id }}
                      >
                        Buchungsdetails ansehen
                      </Link>

                      <button
                        onClick={() => modalOeffnen(booking.id)}
                        disabled={stornierungMutation.isPending}
                      >
                        Buchung stornieren
                      </button>
                    </div>

                    <dialog
                      id={`modal-${booking.id}`}
                      className="stornierung-modal"
                      aria-label="Buchung stornieren"
                    >
                      <h2 className="modal-logo">Eventora.</h2>

                      <h3>Buchung stornieren?</h3>

                      <p>
                        Möchtest du deine Buchung für „{event.titel}“ wirklich
                        stornieren?
                      </p>

                      <p className="modal-hinweis">
                        Dein reservierter Platz wird wieder freigegeben.
                      </p>

                      <div className="modal-buttons">
                        <button
                          className="abbrechen-button"
                          onClick={() => modalSchliessen(booking.id)}
                          autoFocus
                        >
                          Abbrechen
                        </button>

                        <button
                          className="stornieren-button"
                          onClick={() => {
                            modalSchliessen(booking.id);

                            stornierungMutation.mutate({
                              bookingId: booking.id,
                              event,
                            });
                          }}
                          disabled={stornierungMutation.isPending}
                        >
                          Stornieren
                        </button>
                      </div>

                      <p className="modal-footer">DIE KUNST DES ERLEBENS</p>
                    </dialog>
                  </div>
                </div>
              );
            })}
          </div>

          <h3>Vergangene Veranstaltungen</h3>

          {vergangeneBuchungen.length === 0 && (
            <p>Du hast keine vergangenen Veranstaltungen.</p>
          )}

          <div className="bookings-grid">
            {vergangeneBuchungen.map((booking) => {
              const event = eventsQuery.data.find(
                (event) => event.id === booking.eventId,
              );

              if (!event) {
                return null;
              }

              const datum = new Date(event.datum);

              const formatiertesDatum = datum.toLocaleDateString("de-DE");

              return (
                <div className="booking-card" key={booking.id}>
                  <img
                    className="booking-image"
                    src={event.image}
                    alt={event.titel}
                  />

                  <div className="booking-content">
                    <p className="event-kategorie">
                      {event.kategorie} · {event.Ort}
                    </p>

                    <h3>{event.titel}</h3>

                    <p>
                      {formatiertesDatum} · {event.uhrzeit} Uhr
                    </p>

                    <p>Ort: {event.Ort}</p>

                    <p>Veranstaltungsort: {event.veranstaltungsort}</p>

                    <p>Preis: {event.preis} €</p>

                    <div className="booking-actions">
                      <Link
                        to="/dashboard/bookings/$bookingId"
                        params={{ bookingId: booking.id }}
                      >
                        Buchungsdetails ansehen
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <h2 id="favoriten">Meine Favoriten</h2>

      <p>Deine Lieblingsveranstaltungen auf einen Blick.</p>

      {favoriten.length === 0 && (
        <div className="empty-state">
          <span className="empty-heart">♡</span>

          <h3>Noch keine Favoriten</h3>

          <p>Speichere deine Lieblingsveranstaltungen mit einem Herz.</p>

          <Link to="/" hash="veranstaltungen" className="empty-button">
            EVENTS ENTDECKEN
          </Link>
        </div>
      )}

      <div className="events-grid">
        {favoriten.map((event) => {
          const aktuellesEvent = eventsQuery.data.find(
            (e) => e.id === event.id,
          );

          if (!aktuellesEvent) {
            return null;
          }

          return <EventCard key={event.id} event={aktuellesEvent} />;
        })}
      </div>
    </section>
  );
}
