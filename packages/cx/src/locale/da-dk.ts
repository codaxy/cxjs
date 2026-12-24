import { Localization } from "../ui/Localization";

const c = "da-dk";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Feltet er obligatorisk.",
   validatingText: "Validering er i gang...",
   validationExceptionText: "Der opstod en fejl under validering af data. Se loggen for flere oplysninger.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Indlæser...",
   queryErrorText: "Der opstod en fejl under hentning af data.",
   noResultsText: "Ingen resultater fundet.",
   minQueryLengthMessageText: "Skriv mindst {0} tegn.",
   invalidOptionText: "Den valgte mulighed er ikke længere tilgængelig.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Vælg {0:d} eller en tidligere dato.",
   maxExclusiveErrorText: "Vælg en dato før {0:d}.",
   minValueErrorText: "Vælg {0:d} eller en senere dato.",
   minExclusiveErrorText: "Vælg en dato efter {0:d}.",
};

const disabledDaysOfWeekErrorText = "Den valgte ugedag er ikke tilladt.";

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
   maxValueErrorText: "Indtast {0} eller mindre.",
   maxExclusiveErrorText: "Indtast et tal, der er mindre end {0}.",
   minValueErrorText: "Indtast {0} eller mere.",
   minExclusiveErrorText: "Indtast et tal, der er større end {0}.",
   inputErrorText: "Tallet er ugyldigt.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Den indtastede værdi er ugyldig.",
   minLengthValidationErrorText: "Skriv {[{0}-{1}]} tegn mere.",
   maxLengthValidationErrorText: "Brug højst {0} tegn.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Upload er i gang.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Ja",
   noText: "Nej",
});
