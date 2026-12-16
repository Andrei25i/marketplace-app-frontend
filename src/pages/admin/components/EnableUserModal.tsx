import { useEnableUser } from "@/hooks/admin/useAdminUsers";
import type { AdminUserDTO } from "@/types/admin.type";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconAlertCircle } from "@tabler/icons-react";

type EnableUserModalProps = {
  user: AdminUserDTO;
  opened: boolean;
  onClose: () => void;
};

const EnableUserModal = ({ user, opened, onClose }: EnableUserModalProps) => {
  const enableUser = useEnableUser();
  const fullName = `${user.first_name} ${user.last_name}`;

  const handleClose = () => {
    if (enableUser.isPending) return;
    enableUser.reset();
    onClose();
  };

  const handleConfirm = () => {
    enableUser.mutate(user.id, {
      onSuccess: () => {
        notifications.show({
          title: fullName,
          message: "Contul a fost reactivat.",
          color: "green",
        });
        enableUser.reset();
        onClose();
      },
    });
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      title={
        <Text fw={700} size="lg">
          Reactivezi contul?
        </Text>
      }
    >
      <Stack gap="md" pt="md">
        <Text size="sm" lh={1.5}>
          <Text component="span" inherit fw={700}>
            {fullName}
          </Text>{" "}
          se va putea conecta din nou, iar profilul și anunțurile vor redeveni
          vizibile.
        </Text>

        {user.disabled_reason && (
          <Text size="sm" c="dimmed">
            Motivul dezactivării: {user.disabled_reason}
          </Text>
        )}

        {enableUser.error && (
          <Alert color="red" icon={<IconAlertCircle size={18} />}>
            {getErrorMessage(
              enableUser.error,
              "Contul nu a putut fi reactivat.",
            )}
          </Alert>
        )}

        <Group justify="flex-end" gap="sm">
          <Button
            variant="default"
            onClick={handleClose}
            disabled={enableUser.isPending}
          >
            Anulează
          </Button>
          <Button onClick={handleConfirm} loading={enableUser.isPending}>
            Reactivează
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};

export default EnableUserModal;
