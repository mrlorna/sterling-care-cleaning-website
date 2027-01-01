import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CLEANING_SERVICES, COMPANY } from '../data/services';

interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceTitle: string;
  location: string;
  preferredDate: string;
  notes: string;
  createdAt: string;
}

interface ContactPageProps {
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

const STORAGE_KEY = 'sterling_care_bookings_v1';

function loadSavedBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactPage({
  selectedServiceId,
  onServiceChange,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<BookingRecord | null>(null);
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>(() =>
    loadSavedBookings()
  );

  const currentService =
    CLEANING_SERVICES.find((s) => s.id === selectedServiceId) ?? CLEANING_SERVICES[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedLocation = location.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setError('Please enter a valid phone number (e.g. 0708 216 403).');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    if (!trimmedLocation) {
      setError('Please enter your location.');
      return;
    }

    setError(null);

    const record: BookingRecord = {
      id: `SC-${Date.now().toString().slice(-5)}`,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      serviceId: currentService.id,
      serviceTitle: currentService.title,
      location: trimmedLocation,
      preferredDate: preferredDate || 'Flexible',
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-UG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const next = [record, ...savedBookings].slice(0, 5);
    setSavedBookings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }

    setSubmittedRecord(record);
    setName('');
    setPhone('');
    setEmail('');
    setLocation('');
    setPreferredDate('');
    setNotes('');
  };

  const handleClearHistory = () => {
    setSavedBookings([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const buildMessage = (record: BookingRecord) =>
    [
      'Hello Sterling Care & Cleaning Services,',
      `Ref: ${record.id}`,
      `Service: ${record.serviceTitle}`,
      `Name: ${record.name}`,
      `Phone: ${record.phone}`,
      record.email ? `Email: ${record.email}` : null,
      `Location: ${record.location}`,
      `Preferred Date: ${record.preferredDate}`,
      record.notes ? `Details: ${record.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const whatsappHref = submittedRecord
    ? `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
        buildMessage(submittedRecord)
      )}`
    : `https://wa.me/${COMPANY.whatsappNumber}`;

  const mailtoHref = submittedRecord
    ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(
        `Booking Request ${submittedRecord.id} — ${submittedRecord.serviceTitle}`
      )}&body=${encodeURIComponent(buildMessage(submittedRecord))}`
    : `mailto:${COMPANY.email}`;

  return (
    <div>
      <PageHeader
        title="Contact"
        backgroundImage={COMPANY.careKitImage}
      />

      <section className="bg-gradient-to-b from-white via-[#F7F7F9] to-[#E8E5E8] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left column: Direct Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1D21] mb-2">
                  Get in touch
                </h2>
                <p className="text-sm text-[#3F464E] leading-relaxed">
                  We respond promptly to calls, WhatsApp messages, and booking
                  requests during working hours.
                </p>
              </div>

              <div className="space-y-4 text-sm pt-2">
                <a
                  href={`tel:${COMPANY.phoneIntl}`}
                  className="flex items-center gap-3 text-[#1A1D21] hover:text-[#6E1F2E] transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E2E5E9] shrink-0">
                    <Phone className="w-4 h-4 text-[#6E1F2E]" />
                  </span>
                  <span className="font-semibold tabular-nums">
                    {COMPANY.phoneDisplay}
                  </span>
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 text-[#1A1D21] hover:text-[#6E1F2E] transition-colors break-all"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E2E5E9] shrink-0">
                    <Mail className="w-4 h-4 text-[#6E1F2E]" />
                  </span>
                  <span>{COMPANY.email}</span>
                </a>

                <div className="flex items-center gap-3 text-[#3F464E]">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E2E5E9] shrink-0">
                    <MapPin className="w-4 h-4 text-[#6E1F2E]" />
                  </span>
                  <span>{COMPANY.location}</span>
                </div>

                <div className="flex items-center gap-3 text-[#3F464E]">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E2E5E9] shrink-0">
                    <Clock className="w-4 h-4 text-[#6E1F2E]" />
                  </span>
                  <span>{COMPANY.hours}</span>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1A1D21] hover:bg-[#6E1F2E] rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Us
                </a>
                <a
                  href={`tel:${COMPANY.phoneIntl}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#1A1D21] bg-white hover:bg-[#ECEEF0] border border-[#E2E5E9] rounded-full transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#6E1F2E]" />
                  Call Now
                </a>
              </div>
            </div>

            {/* Right column: Booking Form */}
            <div className="lg:col-span-7">
              <div className="bg-white/95 border border-[#E2E5E9] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
                {submittedRecord ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#6E1F2E] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-[#6E1F2E] tabular-nums mb-1">
                          Request Prepared · {submittedRecord.id}
                        </p>
                        <h2 className="text-2xl font-bold text-[#1A1D21]">
                          Thank you, {submittedRecord.name}.
                        </h2>
                        <p className="text-sm text-[#3F464E] mt-1">
                          Send your appointment details directly via WhatsApp or
                          email for immediate confirmation.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#E2E5E9] text-sm">
                      <div>
                        <dt className="text-xs text-[#68707A]">Service</dt>
                        <dd className="font-semibold text-[#1A1D21] mt-0.5">
                          {submittedRecord.serviceTitle}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#68707A]">Location</dt>
                        <dd className="font-semibold text-[#1A1D21] mt-0.5">
                          {submittedRecord.location}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#68707A]">Phone</dt>
                        <dd className="font-semibold text-[#1A1D21] mt-0.5 tabular-nums">
                          {submittedRecord.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#68707A]">Preferred Date</dt>
                        <dd className="font-semibold text-[#1A1D21] mt-0.5">
                          {submittedRecord.preferredDate}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#6E1F2E] hover:bg-[#561622] transition-colors rounded-full whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send on WhatsApp
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#1A1D21] bg-[#F5F6F7] hover:bg-[#ECEEF0] border border-[#E2E5E9] transition-colors rounded-full whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4 text-[#6E1F2E]" />
                        Send via Email
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedRecord(null)}
                        className="px-4 py-3 text-sm font-medium text-[#3F464E] hover:text-[#1A1D21] transition-colors cursor-pointer"
                      >
                        New Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-xs font-semibold text-[#1A1D21] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Sarah Nakato"
                          className="w-full px-4 py-2.5 text-sm bg-[#F8F9FA] border border-[#D6DADF] rounded-lg text-[#1A1D21] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#6E1F2E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-semibold text-[#1A1D21] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 0708 216 403"
                          className="w-full px-4 py-2.5 text-sm bg-[#F8F9FA] border border-[#D6DADF] rounded-lg text-[#1A1D21] placeholder:text-[#9CA3AF] tabular-nums focus:bg-white focus:border-[#6E1F2E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-service"
                          className="block text-xs font-semibold text-[#1A1D21] mb-1.5"
                        >
                          Service Needed *
                        </label>
                        <select
                          id="booking-service"
                          value={selectedServiceId}
                          onChange={(e) => onServiceChange(e.target.value)}
                          className="w-full px-4 py-2.5 text-sm bg-[#F8F9FA] border border-[#D6DADF] rounded-lg text-[#1A1D21] focus:bg-white focus:border-[#6E1F2E] focus:outline-none"
                        >
                          {CLEANING_SERVICES.map((service) => (
                            <option key={service.id} value={service.id}>
                              {service.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-location"
                          className="block text-xs font-semibold text-[#1A1D21] mb-1.5"
                        >
                          Location *
                        </label>
                        <input
                          id="booking-location"
                          type="text"
                          required
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Makerere Kikoni, Kampala"
                          className="w-full px-4 py-2.5 text-sm bg-[#F8F9FA] border border-[#D6DADF] rounded-lg text-[#1A1D21] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#6E1F2E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-xs font-semibold text-[#1A1D21] mb-1.5"
                        >
                          Email Address (Optional)
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full px-4 py-2.5 text-sm bg-[#F8F9FA] border border-[#D6DADF] rounded-lg text-[#1A1D21] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#6E1F2E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-xs font-semibold text-[#1A1D21] mb-1.5"
                        >
                          Preferred Date
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full px-4 py-2.5 text-sm bg-[#F8F9FA] border border-[#D6DADF] rounded-lg text-[#1A1D21] focus:bg-white focus:border-[#6E1F2E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold text-[#1A1D21] mb-1.5"
                      >
                        Short Notes (Optional)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Property size, number of rooms, or special requests..."
                        className="w-full px-4 py-2.5 text-sm bg-[#F8F9FA] border border-[#D6DADF] rounded-lg text-[#1A1D21] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#6E1F2E] focus:outline-none resize-none"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[#6E1F2E] bg-[#F5ECED] border border-[#6E1F2E]/25 px-3.5 py-2.5 rounded-lg"
                      >
                        {error}
                      </p>
                    )}

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#6E1F2E] hover:bg-[#561622] transition-colors rounded-full whitespace-nowrap cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        Book An Appointment
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {savedBookings.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#D6DADF]">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-medium text-[#68707A]">
                      Recent inquiries saved on this device
                    </p>
                    <button
                      type="button"
                      onClick={handleClearHistory}
                      className="inline-flex items-center gap-1 text-xs text-[#68707A] hover:text-[#6E1F2E] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Clear
                    </button>
                  </div>
                  <ul className="divide-y divide-[#E2E5E9]">
                    {savedBookings.map((item) => (
                      <li
                        key={item.id}
                        className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#3F464E]"
                      >
                        <span>
                          <span className="font-semibold text-[#1A1D21] tabular-nums">
                            {item.id}
                          </span>
                          <span className="mx-2 text-[#9CA3AF]">·</span>
                          <span>{item.serviceTitle}</span>
                          <span className="mx-2 text-[#9CA3AF]">·</span>
                          <span>{item.location}</span>
                        </span>
                        <span className="text-[#68707A] tabular-nums">
                          {item.createdAt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
