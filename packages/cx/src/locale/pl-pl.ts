import { Localization } from "../ui/Localization";

const c = "pl-pl";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "To pole jest wymagane.",
   validatingText: "Trwa walidacja...",
   validationExceptionText: "Wystąpił błąd podczas walidacji danych. Szczegóły znajdują się w logu.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Ładowanie...",
   queryErrorText: "Wystąpił błąd podczas pobierania danych.",
   noResultsText: "Nie znaleziono wyników.",
   minQueryLengthMessageText: "Minimalna liczba znaków do wpisania: {0}.",
   invalidOptionText: "Wybrana opcja nie jest już dostępna.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Wybierz {0:d} lub wcześniejszą datę.",
   maxExclusiveErrorText: "Wybierz datę wcześniejszą niż {0:d}.",
   minValueErrorText: "Wybierz {0:d} lub późniejszą datę.",
   minExclusiveErrorText: "Wybierz datę późniejszą niż {0:d}.",
};

const disabledDaysOfWeekErrorText = "Wybrany dzień tygodnia jest niedozwolony.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Dzisiaj",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Wprowadzono nieprawidłową datę.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Wprowadź {0} lub mniej.",
   maxExclusiveErrorText: "Wprowadź liczbę mniejszą niż {0}.",
   minValueErrorText: "Wprowadź {0} lub więcej.",
   minExclusiveErrorText: "Wprowadź liczbę większą niż {0}.",
   inputErrorText: "Wprowadzono nieprawidłową liczbę.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Wprowadzona wartość jest nieprawidłowa.",
   minLengthValidationErrorText: "Liczba brakujących znaków: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Maksymalna liczba znaków: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Trwa przesyłanie pliku.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Tak",
   noText: "Nie",
});
