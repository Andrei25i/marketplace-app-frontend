import DisableUserModal from "@/components/admin/DisableUserModal";
import type { PublicUser } from "@/types/auth.type";
import { ActionIcon, Group, Menu } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconDotsVertical,
  IconShieldCheck,
  IconUserOff,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

type PublicProfileAdminMenuProps = {
  user: PublicUser;
};

const PublicProfileAdminMenu = ({ user }: PublicProfileAdminMenuProps) => {
  const [disableOpened, disableModal] = useDisclosure(false);
  const navigate = useNavigate();

  const showInAdminList = (email: string) =>
    navigate(
      `/admin/users?filter=disabled&search=${encodeURIComponent(email)}`,
      { replace: true },
    );

  return (
    <>
      <Menu position="bottom-end" shadow="md" width={220} withinPortal>
        <Menu.Target>
          <ActionIcon
            variant="subtle"
            color="gray"
            size="lg"
            radius="xl"
            aria-label="Acțiuni administrator"
          >
            <IconDotsVertical size={20} />
          </ActionIcon>
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Label>
            <Group gap={6} wrap="nowrap">
              <IconShieldCheck size={14} />
              Administrator
            </Group>
          </Menu.Label>

          <Menu.Item
            color="red"
            leftSection={<IconUserOff size={16} />}
            onClick={disableModal.open}
          >
            Dezactivează contul
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

      <DisableUserModal
        user={{
          id: String(user.id),
          first_name: user.first_name,
          last_name: user.last_name,
        }}
        opened={disableOpened}
        onClose={disableModal.close}
        onDisabled={(disabled) => showInAdminList(disabled.email)}
      />
    </>
  );
};

export default PublicProfileAdminMenu;
