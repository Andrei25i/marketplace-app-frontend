import { useDisableUser } from "@/hooks/admin/useAdminUsers";
import {
  ACCOUNT_DISABLE_NOTE_MAX,
  ACCOUNT_DISABLE_REASONS,
  type AccountDisableReason,
  type AdminUserDTO,
} from "@/types/admin.type";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import {
  Alert,
  Button,
  Group,
  Modal,
  Select,
  Stack,
  Text,
  Textarea,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconAlertCircle, IconUserOff } from "@tabler/icons-react";
import { useState } from "react";

type DisableTarget = Pick<AdminUserDTO, "id" | "first_name" | "last_name">;

type DisableUserModalProps = {
  user: DisableTarget;
  opened: boolean;
  onClose: () => void;
  onDisabled?: (user: AdminUserDTO) => void;
};

const REASON_OPTIONS = ACCOUNT_DISABLE_REASONS.map((r) => ({ ...r }));

const DisableUserModal = ({
  user,
  opened,
  onClose,
  onDisabled,
}: DisableUserModalProps) => {
  const disableUser = useDisableUser();
  const [reason, setReason] = useState<AccountDisableReason | null>(null);
  const [note, setNote] = useState("");

  const fullName = `${user.first_name} ${user.last_name}`;
  const trimmedNote = note.trim();
  const noteRequired = reason === "other";
  const canConfirm = reason !== null && (!noteRequired || !!trimmedNote);

  const resetForm = () => {
    setReason(null);
    setNote("");
    disableUser.reset();
  };

  const handleClose = () => {
    if (disableUser.isPending) return;
    resetForm();
    onClose();
  };

  const handleConfirm = () => {
    if (!reason || !canConfirm) return;

    disableUser.mutate(
      {
        id: user.id,
        payload: { reason, ...(trimmedNote ? { note: trimmedNote } : {}) },
      },
      {
        onSuccess: (disabled) => {
          notifications.show({
            title: fullName,
            message: "Contul a fost dezactivat.",
            color: "green",
          });
          resetForm();
          onClose();
          onDisabled?.(disabled);
        },
      },
    );
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      closeOnClickOutside={!disableUser.isPending}
      closeOnEscape={!disableUser.isPending}
      withCloseButton={!disableUser.isPending}
      title={
        <Text c="red.7" fw={700} size="lg">
          Dezactivezi contul?
        </Text>
      }
    >
      <Stack gap="md" pt="md">
        <Text size="sm" lh={1.5}>
          <Text component="span" inherit fw={700}>
            {fullName}
          </Text>{" "}
          va fi deconectat de pe toate dispozitivele și nu se va mai putea
          conecta. Profilul și anunțurile nu vor mai fi vizibile pentru ceilalți
          utilizatori.
        </Text>

        <Select
          label="Motivul dezactivării"
          placeholder="Alege un motiv"
          data={REASON_OPTIONS}
          value={reason}
          onChange={(value) => setReason(value as AccountDisableReason | null)}
          allowDeselect={false}
          required
          disabled={disableUser.isPending}
        />

        <Textarea
          label="Detalii"
          placeholder="Detalii despre motivul dezactivării"
          value={note}
          onChange={(e) => setNote(e.currentTarget.value)}
          maxLength={ACCOUNT_DISABLE_NOTE_MAX}
          autosize
          minRows={2}
          maxRows={5}
          required={noteRequired}
          disabled={disableUser.isPending}
        />

        {disableUser.error && (
          <Alert color="red" icon={<IconAlertCircle size={18} />}>
            {getErrorMessage(
              disableUser.error,
              "Contul nu a putut fi dezactivat.",
            )}
          </Alert>
        )}

        <Group justify="flex-end" gap="sm">
          <Button
            variant="default"
            onClick={handleClose}
            disabled={disableUser.isPending}
          >
            Anulează
          </Button>
          <Button
            color="red"
            leftSection={<IconUserOff size={16} />}
            onClick={handleConfirm}
            loading={disableUser.isPending}
            disabled={!canConfirm}
          >
            Dezactivează
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};

export default DisableUserModal;
