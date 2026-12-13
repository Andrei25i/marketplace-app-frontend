import { useFormErrors } from "@/hooks/forms/useFormErrors";
import { adminService } from "@/services/admin.service";
import {
  isValidPhone,
  joinLocation,
  normalizeEmail,
  normalizeName,
  normalizePhone,
} from "@/utils/validators.util";
import { notifications } from "@mantine/notifications";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ADMIN_USERS_KEY } from "./useAdminUsers";

const FIELDS = [
  "last_name",
  "first_name",
  "email",
  "phone_number",
  "city",
] as const;

const EMPTY = {
  first_name: "",
  last_name: "",
  email: "",
  phone_number: "",
  county: "",
  city: "",
};

type FormValues = typeof EMPTY;

const useCreateAdminForm = (onClose: () => void) => {
  const queryClient = useQueryClient();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [isLoading, setIsLoading] = useState(false);

  const {
    formRef,
    fieldErrors,
    generalError,
    resetErrors,
    clearFieldError,
    handleRequestError,
  } = useFormErrors(FIELDS);

  const setValue = (field: keyof FormValues, value: string) => {
    if (field === "phone_number" && !isValidPhone(value)) return;
    setValues((current) => ({ ...current, [field]: value }));
    clearFieldError(field === "county" ? "city" : field);
  };

  const handleClose = () => {
    if (isLoading) return;
    setValues(EMPTY);
    resetErrors();
    onClose();
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetErrors();
    setIsLoading(true);

    try {
      const user = await adminService.createAdmin({
        first_name: normalizeName(values.first_name),
        last_name: normalizeName(values.last_name),
        email: normalizeEmail(values.email),
        phone_number: normalizePhone(values.phone_number),
        city: joinLocation(values.city, values.county),
      });

      void queryClient.invalidateQueries({ queryKey: ADMIN_USERS_KEY });
      notifications.show({
        title: "Administrator creat",
        message: `Un link pentru setarea parolei a fost trimis la ${user.email}.`,
        color: "green",
      });
      setValues(EMPTY);
      onClose();
    } catch (err) {
      handleRequestError(err, "Contul nu a putut fi creat. Încearcă din nou.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formRef,
    values,
    setValue,
    fieldErrors,
    generalError,
    isLoading,
    handleClose,
    handleSubmit,
  };
};

export default useCreateAdminForm;
