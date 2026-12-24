import { Localization } from "../ui/Localization";

const c = "sv-se";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Fältet är obligatoriskt.",
   validatingText: "Validering pågår...",
   validationExceptionText: "Ett fel uppstod när uppgifterna validerades. Se loggen för mer information.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Läser in...",
   queryErrorText: "Ett fel uppstod när data skulle hämtas.",
   noResultsText: "Inga resultat hittades.",
   minQueryLengthMessageText: "Skriv minst {0} tecken.",
   invalidOptionText: "Det valda alternativet är inte längre tillgängligt.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Välj {0:d} eller ett tidigare datum.",
   maxExclusiveErrorText: "Välj ett datum före {0:d}.",
   minValueErrorText: "Välj {0:d} eller ett senare datum.",
   minExclusiveErrorText: "Välj ett datum efter {0:d}.",
};

const disabledDaysOfWeekErrorText = "Den valda veckodagen är inte tillåten.";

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
   inputErrorText: "Datumet är ogiltigt.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Ange {0} eller mindre.",
   maxExclusiveErrorText: "Ange ett tal som är mindre än {0}.",
   minValueErrorText: "Ange {0} eller mer.",
   minExclusiveErrorText: "Ange ett tal som är större än {0}.",
   inputErrorText: "Talet är ogiltigt.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Det angivna värdet är ogiltigt.",
   minLengthValidationErrorText: "Skriv {[{0}-{1}]} tecken till.",
   maxLengthValidationErrorText: "Använd högst {0} tecken.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Uppladdning pågår.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Ja",
   noText: "Nej",
});
