import { Localization } from "../ui/Localization";

const c = "ro-ro";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Acest câmp este obligatoriu.",
   validatingText: "Validarea este în curs...",
   validationExceptionText: "A apărut o eroare la validarea datelor. Consultați jurnalul pentru mai multe detalii.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Se încarcă...",
   queryErrorText: "A apărut o eroare la preluarea datelor.",
   noResultsText: "Nu s-au găsit rezultate.",
   minQueryLengthMessageText: "Numărul minim de caractere de introdus: {0}.",
   invalidOptionText: "Opțiunea selectată nu mai este disponibilă.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Selectați {0:d} sau o dată anterioară.",
   maxExclusiveErrorText: "Selectați o dată anterioară datei de {0:d}.",
   minValueErrorText: "Selectați {0:d} sau o dată ulterioară.",
   minExclusiveErrorText: "Selectați o dată ulterioară datei de {0:d}.",
};

const disabledDaysOfWeekErrorText = "Ziua săptămânii selectată nu este permisă.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Astăzi",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Data introdusă nu este validă.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Introduceți {0} sau o valoare mai mică.",
   maxExclusiveErrorText: "Introduceți un număr mai mic decât {0}.",
   minValueErrorText: "Introduceți {0} sau o valoare mai mare.",
   minExclusiveErrorText: "Introduceți un număr mai mare decât {0}.",
   inputErrorText: "Numărul introdus nu este valid.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Valoarea introdusă nu este validă.",
   minLengthValidationErrorText: "Caractere lipsă: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Numărul maxim de caractere: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Încărcarea fișierului este în curs.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Da",
   noText: "Nu",
});
