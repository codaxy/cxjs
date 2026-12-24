import { Localization } from "../ui/Localization";

const c = "el-gr";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Αυτό το πεδίο είναι υποχρεωτικό.",
   validatingText: "Γίνεται επικύρωση...",
   validationExceptionText:
      "Παρουσιάστηκε σφάλμα κατά την επικύρωση των δεδομένων. Ελέγξτε το αρχείο καταγραφής για περισσότερες λεπτομέρειες.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Φόρτωση...",
   queryErrorText: "Παρουσιάστηκε σφάλμα κατά την ανάκτηση των δεδομένων.",
   noResultsText: "Δεν βρέθηκαν αποτελέσματα.",
   minQueryLengthMessageText: "Ελάχιστος αριθμός χαρακτήρων για πληκτρολόγηση: {0}.",
   invalidOptionText: "Η επιλογή δεν είναι πλέον διαθέσιμη.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Επιλέξτε {0:d} ή προγενέστερη ημερομηνία.",
   maxExclusiveErrorText: "Επιλέξτε ημερομηνία πριν από τις {0:d}.",
   minValueErrorText: "Επιλέξτε {0:d} ή μεταγενέστερη ημερομηνία.",
   minExclusiveErrorText: "Επιλέξτε ημερομηνία μετά τις {0:d}.",
};

const disabledDaysOfWeekErrorText = "Η επιλεγμένη ημέρα της εβδομάδας δεν επιτρέπεται.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Σήμερα",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Η ημερομηνία που εισαγάγατε δεν είναι έγκυρη.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Εισαγάγετε {0} ή μικρότερη τιμή.",
   maxExclusiveErrorText: "Εισαγάγετε αριθμό μικρότερο από {0}.",
   minValueErrorText: "Εισαγάγετε {0} ή μεγαλύτερη τιμή.",
   minExclusiveErrorText: "Εισαγάγετε αριθμό μεγαλύτερο από {0}.",
   inputErrorText: "Ο αριθμός που εισαγάγατε δεν είναι έγκυρος.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Η τιμή που εισαγάγατε δεν είναι έγκυρη.",
   minLengthValidationErrorText: "Χαρακτήρες που λείπουν: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Μέγιστος αριθμός χαρακτήρων: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Η μεταφόρτωση βρίσκεται σε εξέλιξη.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Ναι",
   noText: "Όχι",
});
