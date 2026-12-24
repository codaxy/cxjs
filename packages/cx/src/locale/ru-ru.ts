import { Localization } from "../ui/Localization";

const c = "ru-ru";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Это поле обязательно для заполнения.",
   validatingText: "Выполняется проверка...",
   validationExceptionText: "При проверке данных произошла ошибка. Подробности см. в журнале.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Загрузка...",
   queryErrorText: "При получении данных произошла ошибка.",
   noResultsText: "Ничего не найдено.",
   minQueryLengthMessageText: "Минимальное количество символов для ввода: {0}.",
   invalidOptionText: "Выбранный вариант больше недоступен.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Выберите {0:d} или более раннюю дату.",
   maxExclusiveErrorText: "Выберите дату до {0:d}.",
   minValueErrorText: "Выберите {0:d} или более позднюю дату.",
   minExclusiveErrorText: "Выберите дату после {0:d}.",
};

const disabledDaysOfWeekErrorText = "Выбранный день недели недопустим.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Сегодня",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Введена неверная дата.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Введите {0} или меньше.",
   maxExclusiveErrorText: "Введите число меньше {0}.",
   minValueErrorText: "Введите {0} или больше.",
   minExclusiveErrorText: "Введите число больше {0}.",
   inputErrorText: "Введено неверное число.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Введено недопустимое значение.",
   minLengthValidationErrorText: "Количество недостающих символов: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Максимальное количество символов: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Выполняется отправка файла.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "ОК",
   yesText: "Да",
   noText: "Нет",
});
