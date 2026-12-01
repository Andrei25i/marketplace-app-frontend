import useReviewMutations from "@/hooks/reviews/useReviewMutations";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconAlertCircle, IconTrash } from "@tabler/icons-react";

type DeleteReviewModalProps = {
  opened: boolean;
  onClose: () => void;
  reviewId: string;
  sellerId: string;
};

const DeleteReviewModal = ({
  opened,
  onClose,
  reviewId,
  sellerId,
}: DeleteReviewModalProps) => {
  const { deleteReview } = useReviewMutations();
  const isDeleting = deleteReview.isPending;

  const handleClose = () => {
    if (isDeleting) return;
    deleteReview.reset();
    onClose();
  };

  const handleConfirm = () => {
    deleteReview.mutate(
      { reviewId, sellerId },
      {
        onSuccess: () => {
          notifications.show({
            title: "Recenzie ștearsă",
            message: "Recenzia a fost ștearsă cu succes.",
            color: "green",
          });
          onClose();
        },
      },
    );
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      title={
        <Text c="red.7" fw={700} size="lg">
          Ștergere recenzie
        </Text>
      }
      closeOnClickOutside={!isDeleting}
      closeOnEscape={!isDeleting}
      withCloseButton={!isDeleting}
    >
      <Stack gap="md" pt="md">
        <Text size="sm">Ești sigur că vrei să ștergi această recenzie?</Text>

        {deleteReview.error && (
          <Alert
            color="red"
            icon={<IconAlertCircle size={18} />}
            title="Ștergerea recenziei a eșuat"
          >
            {getErrorMessage(
              deleteReview.error,
              "Recenzia nu a putut fi ștearsă. Încearcă din nou.",
            )}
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
            onClick={handleConfirm}
            loading={isDeleting}
          >
            Șterge
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};

export default DeleteReviewModal;
