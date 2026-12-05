import { useState } from "react";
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
import { IconAlertCircle, IconTrash } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import {
  AD_REMOVAL_NOTE_MAX,
  AD_REMOVAL_REASONS,
  type AdRemovalReason,
  type DeleteAdPayload,
} from "@/types/ads.type";

type DeleteAdModalProps = {
  opened: boolean;
  onClose: () => void;
  onConfirm: (removal?: DeleteAdPayload) => Promise<void>;
  isModeration?: boolean;
};

const REASON_OPTIONS = AD_REMOVAL_REASONS.map((r) => ({ ...r }));

const DeleteAdModal = ({
  opened,
  onClose,
  onConfirm,
  isModeration = false,
}: DeleteAdModalProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const [reason, setReason] = useState<AdRemovalReason | null>(null);
  const [note, setNote] = useState("");

  const trimmedNote = note.trim();
  const noteRequired = reason === "other";
  const canConfirm =
    !isModeration || (reason !== null && (!noteRequired || !!trimmedNote));

  const resetForm = () => {
    setError("");
    setReason(null);
    setNote("");
  };

  const handleConfirm = async () => {
    if (!canConfirm) return;

    setError("");
    setIsDeleting(true);

    const removal: DeleteAdPayload | undefined =
      isModeration && reason
        ? { reason, ...(trimmedNote ? { note: trimmedNote } : {}) }
        : undefined;

    try {
      await onConfirm(removal);
      resetForm();

      notifications.show({
        title: "Anunț șters",
        message: "Anunțul a fost șters cu succes.",
        color: "green",
      });
    } catch (err) {
      setError(
        getErrorMessage(err, "Anunțul nu a putut fi șters. Încearcă din nou."),
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    if (isDeleting) return;
    resetForm();
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      title={
        <Text c="red.7" fw={700} size="lg">
          Ștergere anunț
        </Text>
      }
      closeOnClickOutside={!isDeleting}
      closeOnEscape={!isDeleting}
      withCloseButton={!isDeleting}
    >
      <Stack gap="md" pt="md">
        <Text size="sm" lh={1.5}>
          Ești sigur că vrei să ștergi acest anunț? Această acțiune este{" "}
          <Text component="span" fw={700} c="red.7">
            ireversibilă
          </Text>
          .
        </Text>

        <Text size="sm">
          Anunțul și imaginile asociate vor fi șterse definitiv.
        </Text>

        {isModeration && (
          <>
            <Select
              label="Motivul ștergerii"
              placeholder="Alege un motiv"
              data={REASON_OPTIONS}
              value={reason}
              onChange={(value) => setReason(value as AdRemovalReason | null)}
              allowDeselect={false}
              required
              disabled={isDeleting}
            />

            <Textarea
              label="Detalii"
              placeholder="Detalii despre motivul ștergerii"
              value={note}
              onChange={(e) => setNote(e.currentTarget.value)}
              maxLength={AD_REMOVAL_NOTE_MAX}
              autosize
              minRows={2}
              maxRows={5}
              required={noteRequired}
              disabled={isDeleting}
            />
          </>
        )}

        {error && (
          <Alert
            color="red"
            icon={<IconAlertCircle size={18} />}
            title="Ștergerea anunțului a eșuat"
          >
            {error}
          </Alert>
        )}

        <Group justify="flex-end" gap="sm" mt="sm">
          <Button
            type="button"
            variant="default"
            onClick={handleClose}
            disabled={isDeleting}
          >
            Anulează
          </Button>

          <Button
            type="button"
            color="red"
            leftSection={<IconTrash size={16} />}
            onClick={() => void handleConfirm()}
            loading={isDeleting}
            disabled={!canConfirm}
          >
            Șterge
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};

export default DeleteAdModal;
