import { Localization } from "../ui/Localization";

const c = "bg-bg";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Това поле е задължително.",
   validatingText: "Извършва се проверка...",
   validationExceptionText: "Възникна грешка при проверката на данните. Вижте дневника за повече подробности.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Зареждане...",
   queryErrorText: "Възникна грешка при извличането на данните.",
   noResultsText: "Няма намерени резултати.",
   minQueryLengthMessageText: "Минимален брой знаци за въвеждане: {0}.",
   invalidOptionText: "Избраната опция вече не е налична.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Изберете {0:d} или по-ранна дата.",
   maxExclusiveErrorText: "Изберете дата преди {0:d}.",
   minValueErrorText: "Изберете {0:d} или по-късна дата.",
   minExclusiveErrorText: "Изберете дата след {0:d}.",
};

const disabledDaysOfWeekErrorText = "Избраният ден от седмицата не е разрешен.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Днес",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Въведена е невалидна дата.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Въведете {0} или по-малко.",
   maxExclusiveErrorText: "Въведете число, по-малко от {0}.",
   minValueErrorText: "Въведете {0} или повече.",
   minExclusiveErrorText: "Въведете число, по-голямо от {0}.",
   inputErrorText: "Въведено е невалидно число.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Въведената стойност е невалидна.",
   minLengthValidationErrorText: "Брой липсващи знаци: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Максимален брой знаци: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Файлът се качва.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "ОК",
   yesText: "Да",
   noText: "Не",
});
