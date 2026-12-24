import { Localization } from "../ui/Localization";

const c = "uk-ua";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Це поле є обов'язковим.",
   validatingText: "Триває перевірка...",
   validationExceptionText: "Під час перевірки даних сталася помилка. Докладніше див. у журналі.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Завантаження...",
   queryErrorText: "Під час отримання даних сталася помилка.",
   noResultsText: "Нічого не знайдено.",
   minQueryLengthMessageText: "Мінімальна кількість символів для введення: {0}.",
   invalidOptionText: "Вибраний варіант більше не доступний.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Виберіть {0:d} або ранішу дату.",
   maxExclusiveErrorText: "Виберіть дату до {0:d}.",
   minValueErrorText: "Виберіть {0:d} або пізнішу дату.",
   minExclusiveErrorText: "Виберіть дату після {0:d}.",
};

const disabledDaysOfWeekErrorText = "Вибраний день тижня не дозволений.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Сьогодні",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Введено неправильну дату.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Введіть {0} або менше.",
   maxExclusiveErrorText: "Введіть число, менше ніж {0}.",
   minValueErrorText: "Введіть {0} або більше.",
   minExclusiveErrorText: "Введіть число, більше ніж {0}.",
   inputErrorText: "Введено неправильне число.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Введене значення неправильне.",
   minLengthValidationErrorText: "Кількість символів, яких бракує: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Максимальна кількість символів: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Триває вивантаження файлу.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Так",
   noText: "Ні",
});
