import { Localization } from "../ui/Localization";

const c = "it-it";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Questo campo è obbligatorio.",
   validatingText: "Convalida in corso...",
   validationExceptionText:
      "Si è verificato un errore durante la convalida dei dati. Controllare il log per maggiori dettagli.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Caricamento...",
   queryErrorText: "Si è verificato un errore durante il recupero dei dati.",
   noResultsText: "Nessun risultato trovato.",
   minQueryLengthMessageText: "Numero minimo di caratteri da digitare: {0}.",
   invalidOptionText: "L'opzione selezionata non è più disponibile.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Selezionare {0:d} o una data precedente.",
   maxExclusiveErrorText: "Selezionare una data precedente al {0:d}.",
   minValueErrorText: "Selezionare {0:d} o una data successiva.",
   minExclusiveErrorText: "Selezionare una data successiva al {0:d}.",
};

const disabledDaysOfWeekErrorText = "Il giorno della settimana selezionato non è consentito.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Oggi",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "La data inserita non è valida.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Inserire {0} o un valore inferiore.",
   maxExclusiveErrorText: "Inserire un numero inferiore a {0}.",
   minValueErrorText: "Inserire {0} o un valore superiore.",
   minExclusiveErrorText: "Inserire un numero superiore a {0}.",
   inputErrorText: "Il numero inserito non è valido.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Il valore inserito non è valido.",
   minLengthValidationErrorText: "Caratteri mancanti: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Numero massimo di caratteri: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Caricamento del file in corso.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Sì",
   noText: "No",
});
