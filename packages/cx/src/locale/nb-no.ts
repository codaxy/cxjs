import { Localization } from "../ui/Localization";

const c = "nb-no";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Feltet er obligatorisk.",
   validatingText: "Validering pågår...",
   validationExceptionText: "Det oppstod en feil under validering av data. Se loggen for mer informasjon.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Laster inn...",
   queryErrorText: "Det oppstod en feil under henting av data.",
   noResultsText: "Ingen resultater funnet.",
   minQueryLengthMessageText: "Skriv minst {0} tegn.",
   invalidOptionText: "Det valgte alternativet er ikke lenger tilgjengelig.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Velg {0:d} eller en tidligere dato.",
   maxExclusiveErrorText: "Velg en dato før {0:d}.",
   minValueErrorText: "Velg {0:d} eller en senere dato.",
   minExclusiveErrorText: "Velg en dato etter {0:d}.",
};

const disabledDaysOfWeekErrorText = "Den valgte ukedagen er ikke tillatt.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "I dag",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Datoen er ugyldig.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Skriv inn {0} eller mindre.",
   maxExclusiveErrorText: "Skriv inn et tall som er mindre enn {0}.",
   minValueErrorText: "Skriv inn {0} eller mer.",
   minExclusiveErrorText: "Skriv inn et tall som er større enn {0}.",
   inputErrorText: "Tallet er ugyldig.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Den angitte verdien er ugyldig.",
   minLengthValidationErrorText: "Skriv {[{0}-{1}]} tegn til.",
   maxLengthValidationErrorText: "Bruk høyst {0} tegn.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Opplasting pågår.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Ja",
   noText: "Nei",
});
