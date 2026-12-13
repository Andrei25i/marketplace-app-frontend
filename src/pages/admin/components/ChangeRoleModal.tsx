import { useSetUserRole } from "@/hooks/admin/useAdminUsers";
import type { AdminUserDTO } from "@/types/admin.type";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconAlertCircle } from "@tabler/icons-react";

type ChangeRoleModalProps = {
  user: AdminUserDTO;
  opened: boolean;
  onClose: () => void;
};

const ChangeRoleModal = ({ user, opened, onClose }: ChangeRoleModalProps) => {
  const setRole = useSetUserRole();
  const isDemotion = user.role === "admin";
  const fullName = `${user.first_name} ${user.last_name}`;

  const handleClose = () => {
    if (setRole.isPending) return;
    setRole.reset();
    onClose();
  };

  const handleConfirm = () => {
    setRole.mutate(
      { id: user.id, role: isDemotion ? "user" : "admin" },
      {
        onSuccess: () => {
          notifications.show({
            message: isDemotion
              ? `${fullName} nu mai este administrator.`
              : `${fullName} este acum administrator.`,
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
        <Text fw={700} size="lg">
          {isDemotion
            ? "Elimini un administrator?"
            : "Adaugi un administrator?"}
        </Text>
      }
    >
      <Stack gap="md" pt="md">
        <Text size="sm">
          <Text component="span" inherit fw={700}>
            {fullName}
          </Text>{" "}
          {isDemotion
            ? "nu va mai putea șterge anunțurile altora și nici gestiona utilizatorii. Contul și anunțurile rămân neschimbate."
            : "va putea șterge orice anunț și va putea adăuga sau elimina administratori."}
        </Text>

        {setRole.error && (
          <Alert color="red" icon={<IconAlertCircle size={18} />}>
            {getErrorMessage(setRole.error, "Rolul nu a putut fi schimbat.")}
          </Alert>
        )}

        <Group justify="flex-end" gap="sm">
          <Button
            variant="default"
            onClick={handleClose}
            disabled={setRole.isPending}
          >
            Anulează
          </Button>
          <Button
            color={isDemotion ? "red" : "primary"}
            onClick={handleConfirm}
            loading={setRole.isPending}
          >
            Ok
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};

export default ChangeRoleModal;
