import React, { useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Search,
  CheckCircle2,
  XCircle,
  Users,
  Utensils,
  Sparkles,
  Send,
  AlertCircle,
  RotateCcw,
  Check,
  X,
  UserPlus,
} from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import {
  searchGuests,
  getGuestLabel,
  getGuestHint,
  getGuestDisplayName,
  canSearchQuery,
} from '../data/guestsData';

export default function RSVP() {
  const { rsvp, couple } = weddingConfig;

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedGuests, setSelectedGuests] = useState([]);
  const [searchError, setSearchError] = useState(false);
  const [alreadyAddedMessage, setAlreadyAddedMessage] = useState('');

  // Form responses state: keyed by guest id so duplicate names stay distinct
  const [attendance, setAttendance] = useState({});
  const [dietary, setDietary] = useState({});
  const [generalDietary, setGeneralDietary] = useState('');

  // Submission lifecycle state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const selectedIds = new Set(selectedGuests.map((guest) => guest.id));
  const isComposingRef = useRef(false);
  const searchInputRef = useRef(null);

  const refreshSuggestions = (query) => {
    if (canSearchQuery(query)) {
      const allMatches = searchGuests(query);
      const matches = allMatches.filter((guest) => !selectedIds.has(guest.id));
      setSuggestions(matches);
      if (matches.length === 0 && allMatches.length > 0) {
        setAlreadyAddedMessage('That guest is already on this RSVP. Search for another name to add someone else.');
        setSearchError(false);
      } else {
        setSearchError(matches.length === 0);
        setAlreadyAddedMessage('');
      }
      return matches;
    }
    setSuggestions([]);
    setSearchError(false);
    return [];
  };

  const applySearchQuery = (query) => {
    setSearchQuery(query);
    setSearchError(false);
    setAlreadyAddedMessage('');
    refreshSuggestions(query);
  };

  // Keep the controlled value in sync while composing so React does not wipe
  // the input, but wait until composition ends before searching.
  const handleSearchChange = (e) => {
    const query = e.target.value;
    if (isComposingRef.current || e.nativeEvent.isComposing) {
      setSearchQuery(query);
      return;
    }
    applySearchQuery(query);
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleCompositionEnd = (e) => {
    isComposingRef.current = false;
    applySearchQuery(e.target.value);
  };

  const addGuest = (guest) => {
    if (selectedIds.has(guest.id)) {
      setAlreadyAddedMessage(`${guest.name} is already on this RSVP.`);
      setSuggestions([]);
      setSearchQuery('');
      return;
    }

    setSelectedGuests((prev) => [...prev, guest]);
    setAttendance((prev) => ({ ...prev, [guest.id]: true }));
    setDietary((prev) => ({ ...prev, [guest.id]: 'No Restrictions' }));
    setSuggestions([]);
    setSearchQuery('');
    setSearchError(false);
    setAlreadyAddedMessage('');
  };

  const removeGuest = (guestId) => {
    setSelectedGuests((prev) => prev.filter((guest) => guest.id !== guestId));
    setAttendance((prev) => {
      const next = { ...prev };
      delete next[guestId];
      return next;
    });
    setDietary((prev) => {
      const next = { ...prev };
      delete next[guestId];
      return next;
    });
  };

  // Execute search button / Enter key
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (isComposingRef.current) return;

    const query = (searchInputRef.current?.value ?? searchQuery).trim();
    if (!query) return;
    if (query !== searchQuery) {
      applySearchQuery(query);
    }

    const allMatches = searchGuests(query);
    const availableMatches = allMatches.filter((guest) => !selectedIds.has(guest.id));
    setSearchQuery(query);

    if (availableMatches.length === 1) {
      addGuest(availableMatches[0]);
      return;
    }

    if (availableMatches.length > 1) {
      setSuggestions(availableMatches);
      setSearchError(false);
      setAlreadyAddedMessage('');
      return;
    }

    if (allMatches.length > 0) {
      setAlreadyAddedMessage('That guest is already on this RSVP. Search for another name to add someone else.');
      setSearchError(false);
      setSuggestions([]);
      return;
    }

    setSearchError(true);
    setAlreadyAddedMessage('');
    setSuggestions([]);
  };

  // Toggle attending status for a member
  const setMemberAttendance = (guestId, isAttending) => {
    setAttendance((prev) => ({
      ...prev,
      [guestId]: isAttending,
    }));
  };

  // Set dietary restriction for a member
  const setMemberDietary = (guestId, restriction) => {
    setDietary((prev) => ({
      ...prev,
      [guestId]: restriction,
    }));
  };

  // Trigger confetti burst
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C5A880', '#FAF7F2', '#4A3F35', '#DFD1BD', '#7C8A76'],
      });
    } catch (e) {
      // Graceful fallback if canvas is restricted
    }
  };

  // Helper to encode form data for Netlify Forms
  const encodeFormData = (data) => {
    return Object.keys(data)
      .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
      .join('&');
  };

  const guestLabels = selectedGuests.map((guest) => getGuestLabel(guest));

  // Handle final RSVP submission
  const handleSubmitRSVP = async (e) => {
    e.preventDefault();
    if (selectedGuests.length === 0) return;

    setIsSubmitting(true);
    setSubmitError(null);

    // Format submission payload using the existing Sheet/Netlify field names
    const hasAnyAttending = selectedGuests.some((guest) => attendance[guest.id]);

    const attendanceSummary = selectedGuests
      .map((guest) => `${getGuestLabel(guest)}: ${attendance[guest.id] ? 'Attending' : 'Declined'}`)
      .join(' | ');

    const dietarySummary = hasAnyAttending
      ? selectedGuests
          .map((guest) => `${getGuestLabel(guest)}: ${attendance[guest.id] ? (dietary[guest.id] || 'No Restrictions') : 'Declined'}`)
          .join(' | ') + (generalDietary.trim() ? ` (Note: ${generalDietary.trim()})` : '')
      : 'N/A (All Declined)';

    const submissionData = {
      'form-name': rsvp.formName,
      guest_name: guestLabels[0],
      party_members: guestLabels.join(', '),
      attendance: attendanceSummary,
      dietary_restrictions: dietarySummary,
      notes: '',
      submitted_at: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }),
    };

    try {
      // 1. Post to Google Sheets Webhook
      if (rsvp.googleSheetWebhookUrl) {
        fetch(rsvp.googleSheetWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(submissionData),
        }).catch((err) => {
          console.warn('Google Sheets Webhook submission error (handled gracefully):', err);
        });
      }

      // 2. Submit to Netlify Forms (for production hosting)
      try {
        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encodeFormData(submissionData),
        });
      } catch (netlifyErr) {
        // Ignored on local dev environment
        console.warn('Netlify form submission note:', netlifyErr);
      }

      setIsSubmitted(true);
      triggerConfetti();
    } catch (err) {
      console.error('RSVP submission error:', err);
      setSubmitError('There was a temporary issue submitting your RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form to search again
  const handleReset = () => {
    setSelectedGuests([]);
    setSearchQuery('');
    setSuggestions([]);
    setIsSubmitted(false);
    setAttendance({});
    setDietary({});
    setGeneralDietary('');
    setSubmitError(null);
    setSearchError(false);
    setAlreadyAddedMessage('');
  };

  const hasAnyAttending = selectedGuests.some((guest) => attendance[guest.id]);
  const thankYouName = selectedGuests[0]?.name || 'friends';

  return (
    <section id="rsvp" className="py-20 lg:py-28 bg-[#FAF7F2] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#8C7A6B] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Celebrate With Us</span>
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#4A3F35] font-normal tracking-wide">
            {rsvp.sectionTitle}
          </h2>
          <div className="w-16 h-[1px] bg-[#C5A880] mx-auto my-4" />
          <p className="text-[#6C5840] text-sm sm:text-base font-light leading-relaxed">
            {rsvp.sectionSubtitle}
          </p>
        </div>

        {/* RSVP Card Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E8DFD1] shadow-card">
          {/* Submitted Confirmation State */}
          {isSubmitted ? (
            <div className="text-center py-8 space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 text-green-600 flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#4A3F35] font-normal">
                  Thank You, {thankYouName}!
                </h3>
                <p className="text-[#6C5840] text-sm sm:text-base font-light mt-2 max-w-md mx-auto">
                  Your RSVP response has been successfully recorded. We are so grateful for your presence in our lives!
                </p>
              </div>

              {/* Response Summary Box */}
              <div className="bg-[#FAF7F2] rounded-2xl p-6 max-w-lg mx-auto text-left border border-[#E8DFD1] space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-[#8C7A6B] font-semibold border-b border-[#E8DFD1]/60 pb-2">
                  RSVP Summary
                </h4>
                {selectedGuests.map((guest) => (
                  <div key={guest.id} className="flex items-center justify-between text-sm gap-3">
                    <span className="font-medium text-[#4A3F35]">{getGuestDisplayName(guest)}</span>
                    <span
                      className={`px-3 py-0.5 rounded-full text-xs font-semibold ${
                        attendance[guest.id]
                          ? 'bg-green-100 text-green-800'
                          : 'bg-[#EDE3D5] text-[#7A644A]'
                      }`}
                    >
                      {attendance[guest.id] ? 'Attending' : 'Declined'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#logistics"
                  className="px-6 py-2.5 rounded-full bg-[#4A3F35] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold hover:bg-[#32281D] transition-colors"
                >
                  View Schedule & Logistics
                </a>
                <button
                  onClick={handleReset}
                  className="inline-flex items-center space-x-1.5 px-6 py-2.5 rounded-full border border-[#E8DFD1] text-[#6C5840] text-xs uppercase tracking-wider font-medium hover:bg-[#FAF7F2] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Update Response or Search Another</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitRSVP} className="space-y-8">
              {/* Guest Search */}
              <div className="max-w-xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#4A3F35] font-normal">
                    Find Your Invitation
                  </h3>
                  <p className="text-[#8C7A6B] text-xs sm:text-sm font-light">
                    Search by first name, last name, or both, then add each invited guest you are RSVPing for. You can add more than one person and remove anyone added by mistake.
                  </p>
                </div>

                <div className="relative">
                  <div className="relative">
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={handleSearchChange}
                      onCompositionStart={handleCompositionStart}
                      onCompositionEnd={handleCompositionEnd}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          if (isComposingRef.current || e.nativeEvent.isComposing || e.keyCode === 229) {
                            return;
                          }
                          e.preventDefault();
                          handleSearchSubmit(e);
                        }
                      }}
                      placeholder="e.g. Sam Liu, Huiling Huang, 黄惠玲..."
                      autoComplete="off"
                      className="w-full pl-11 pr-28 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1] text-[#4A3F35] text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A880]/50 focus:border-[#C5A880] transition-all"
                    />
                    <Search className="w-5 h-5 text-[#8C7A6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl bg-[#4A3F35] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold hover:bg-[#32281D] transition-colors"
                    >
                      Find
                    </button>
                  </div>

                  {/* Matching guests */}
                  {suggestions.length > 0 && (
                    <div className="mt-2 bg-white rounded-2xl shadow-xl border border-[#E8DFD1] overflow-hidden animate-in fade-in slide-in-from-top-2">
                      <div className="px-4 py-2.5 bg-[#FAF7F2] border-b border-[#E8DFD1]/60 text-[11px] uppercase tracking-wider text-[#8C7A6B] font-semibold">
                        {suggestions.length} matching {suggestions.length === 1 ? 'guest' : 'guests'}
                        {suggestions.length > 6 ? ' · scroll to see everyone' : ''}
                      </div>
                      <div className="divide-y divide-[#E8DFD1]/60 max-h-[28rem] overflow-y-auto">
                        {suggestions.map((guest) => (
                          <button
                            key={guest.id}
                            type="button"
                            onClick={() => addGuest(guest)}
                            className="w-full p-4 text-left hover:bg-[#FAF7F2] transition-colors flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="font-serif text-lg text-[#4A3F35]">{getGuestDisplayName(guest)}</div>
                              <div className="text-xs text-[#8C7A6B] font-light">
                                {getGuestHint(guest)}
                              </div>
                            </div>
                            <span className="inline-flex items-center space-x-1 text-xs text-[#C5A880] uppercase tracking-wider font-semibold flex-shrink-0">
                              <UserPlus className="w-3.5 h-3.5" />
                              <span>Add</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* No match error alert */}
                {searchError && (
                  <div className="p-4 rounded-2xl bg-[#F4EFE6] border border-[#E8DFD1] flex items-start space-x-3 text-xs text-[#6C5840] leading-relaxed animate-in fade-in">
                    <AlertCircle className="w-4 h-4 text-[#8C7A6B] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#4A3F35] block mb-0.5">
                        Invitation Not Found
                      </span>
                      We could not find an invitation under &quot;{searchQuery}&quot;. To keep our celebration intimate, our guest list is strictly reserved for named invitees. If there might be a spelling discrepancy, please try searching with just your last name or contact {couple.bride} & {couple.groom}.
                    </div>
                  </div>
                )}

                {alreadyAddedMessage && (
                  <div className="p-4 rounded-2xl bg-[#F4EFE6] border border-[#E8DFD1] text-xs text-[#6C5840] leading-relaxed">
                    {alreadyAddedMessage}
                  </div>
                )}
              </div>

              {selectedGuests.length > 0 && (
                <>
                  {/* Selected guests banner */}
                  <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-wider text-[#C5A880] font-semibold mb-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>Guests on this RSVP</span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#4A3F35] font-normal">
                        {selectedGuests.length} {selectedGuests.length === 1 ? 'guest' : 'guests'}
                      </h3>
                      <p className="text-xs text-[#8C7A6B] font-light mt-0.5">
                        Set attendance and dietary notes for each person, then submit once.
                      </p>
                    </div>
                  </div>

                  {/* Per-Guest Attendance & Dietary Selection */}
                  <div className="space-y-6">
                    <h4 className="font-serif text-xl text-[#4A3F35] font-normal border-b border-[#E8DFD1]/60 pb-2">
                      Guest Responses
                    </h4>

                    {selectedGuests.map((guest, idx) => (
                      <div
                        key={guest.id}
                        className="p-5 rounded-2xl bg-[#FAF7F2]/60 border border-[#E8DFD1] space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-[#8C7A6B] font-medium block">
                              Guest {idx + 1}
                            </span>
                            <div className="font-serif text-xl text-[#4A3F35] font-normal">
                              {getGuestDisplayName(guest)}
                            </div>
                            <div className="text-xs text-[#8C7A6B] font-light mt-0.5">
                              {getGuestHint(guest)}
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                            {/* Attendance Buttons */}
                            <div className="inline-flex rounded-xl bg-white p-1 border border-[#E8DFD1] shadow-xs">
                              <button
                                type="button"
                                onClick={() => setMemberAttendance(guest.id, true)}
                                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
                                  attendance[guest.id]
                                    ? 'bg-[#4A3F35] text-[#FAF7F2] shadow-sm'
                                    : 'text-[#8C7A6B] hover:text-[#4A3F35]'
                                }`}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Attending</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setMemberAttendance(guest.id, false)}
                                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
                                  !attendance[guest.id]
                                    ? 'bg-[#8C7A6B] text-[#FAF7F2] shadow-sm'
                                    : 'text-[#8C7A6B] hover:text-[#4A3F35]'
                                }`}
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Declining</span>
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeGuest(guest.id)}
                              className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl border border-[#E8DFD1] text-[#8C7A6B] text-xs uppercase tracking-wider font-medium hover:bg-white hover:text-[#4A3F35] transition-colors"
                              aria-label={`Remove ${getGuestDisplayName(guest)} from this RSVP`}
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>

                        {/* Dietary Restrictions (shown if attending) */}
                        {attendance[guest.id] && (
                          <div className="pt-3 border-t border-[#E8DFD1]/60 flex flex-col sm:flex-row sm:items-center gap-3 animate-in fade-in">
                            <span className="text-xs text-[#8C7A6B] font-medium flex items-center space-x-1.5 flex-shrink-0">
                              <Utensils className="w-3.5 h-3.5 text-[#C5A880]" />
                              <span>Dietary Needs:</span>
                            </span>
                            <select
                              value={dietary[guest.id] || 'No Restrictions'}
                              onChange={(e) => setMemberDietary(guest.id, e.target.value)}
                              className="w-full sm:w-auto px-3 py-1.5 rounded-lg bg-white border border-[#E8DFD1] text-xs text-[#4A3F35] focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
                            >
                              {rsvp.dietaryOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Additional Dietary Instructions (hidden if declining) */}
                  {hasAnyAttending && (
                    <div className="animate-in fade-in duration-200">
                      <label className="block text-xs uppercase tracking-wider text-[#8C7A6B] font-semibold mb-1">
                        Special Dietary Instructions / Severe Allergies (Optional)
                      </label>
                      <input
                        type="text"
                        value={generalDietary}
                        onChange={(e) => setGeneralDietary(e.target.value)}
                        placeholder="e.g. Severe peanut allergy, celiac gluten-free..."
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD1] text-xs text-[#4A3F35] focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
                      />
                    </div>
                  )}

                  {/* Error warning if submit fails */}
                  {submitError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                      {submitError}
                    </div>
                  )}

                  {/* Submit Buttons */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E8DFD1]/80">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs uppercase tracking-wider text-[#8C7A6B] hover:text-[#4A3F35] transition-colors"
                    >
                      Clear guests
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-full bg-[#4A3F35] text-[#FAF7F2] text-xs uppercase tracking-widest font-semibold hover:bg-[#32281D] active:scale-95 transition-all shadow-md disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <span>Submitting RSVP...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Confirm & Submit RSVP</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
