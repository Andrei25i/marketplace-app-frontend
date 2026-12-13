import LocationSelector from "@/components/ui/forms/LocationSelector";
import useCreateAdminForm from "@/hooks/admin/useCreateAdminForm";
import {
  Alert,
  Button,
  Flex,
  Group,
  Modal,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import {
  IconAlertCircle,
  IconIdBadge2,
  IconMail,
  IconPhone,
} from "@tabler/icons-react";

type CreateAdminModalProps = {
  opened: boolean;
  onClose: () => void;
};

const CreateAdminModal = ({ opened, onClose }: CreateAdminModalProps) => {
  const {
    formRef,
    values,
    setValue,
    fieldErrors,
    generalError,
    isLoading,
    handleClose,
    handleSubmit,
  } = useCreateAdminForm(onClose);

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      size="lg"
      title={
        <Text fw={700} size="lg">
          Administrator nou
        </Text>
      }
    >
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <Stack gap="md" pt="md">
          <Text size="sm" c="dimmed">
            Noul administrator va primi pe email un link pentru setarea parolei.
          </Text>

          <Flex gap="md" wrap="wrap">
            <TextInput
              label="Nume"
              autoCapitalize="words"
              placeholder="Numele de familie"
              style={{ flex: "1 1 140px" }}
              leftSection={<IconIdBadge2 size={18} />}
              withAsterisk
              value={values.last_name}
              onChange={(e) => setValue("last_name", e.currentTarget.value)}
              error={fieldErrors.last_name}
            />
            <TextInput
              label="Prenume"
              autoCapitalize="words"
              placeholder="Prenumele"
              style={{ flex: "1 1 140px" }}
              leftSection={<IconIdBadge2 size={18} />}
              withAsterisk
              value={values.first_name}
              onChange={(e) => setValue("first_name", e.currentTarget.value)}
              error={fieldErrors.first_name}
            />
          </Flex>

          <TextInput
            label="Email"
            placeholder="Adresa de email"
            type="email"
            autoComplete="off"
            leftSection={<IconMail size={18} />}
            withAsterisk
            value={values.email}
            onChange={(e) => setValue("email", e.currentTarget.value)}
            error={fieldErrors.email}
          />

          <TextInput
            label="Telefon"
            placeholder="Număr de mobil"
            type="tel"
            autoComplete="off"
            leftSection={<IconPhone size={18} />}
            withAsterisk
            value={values.phone_number}
            onChange={(e) => setValue("phone_number", e.currentTarget.value)}
            error={fieldErrors.phone_number}
          />

          <LocationSelector
            selectedCounty={values.county}
            selectedCity={values.city}
            onCountyChange={(county) => setValue("county", county)}
            onCityChange={(city) => setValue("city", city)}
            cityError={fieldErrors.city}
          />

          {generalError && (
            <Alert
              color="red"
              icon={<IconAlertCircle size={18} />}
              data-form-error
            >
              {generalError}
            </Alert>
          )}

          <Group justify="flex-end" gap="sm" mt="sm">
            <Button
              variant="default"
              onClick={handleClose}
              disabled={isLoading}
            >
              Anulează
            </Button>
            <Button type="submit" loading={isLoading}>
              Creează contul
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
};

export default CreateAdminModal;
