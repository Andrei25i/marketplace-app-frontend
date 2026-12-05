import { ActionIcon, Group, Menu } from "@mantine/core";
import {
  IconDotsVertical,
  IconEye,
  IconEyeOff,
  IconPencil,
  IconShieldCheck,
  IconTrash,
} from "@tabler/icons-react";

type AdActionsMenuProps = {
  canEdit: boolean;
  isModeration: boolean;
  isActive: boolean;
  onEdit: () => void;
  onToggleActive: () => void;
  onDelete: () => void;
};

const AdActionsMenu = ({
  canEdit,
  isModeration,
  isActive,
  onEdit,
  onToggleActive,
  onDelete,
}: AdActionsMenuProps) => {
  return (
    <Menu position="bottom-end" shadow="md" width={220} withinPortal>
      <Menu.Target>
        <ActionIcon
          variant="subtle"
          color="gray"
          size="lg"
          radius="xl"
          aria-label="Acțiuni anunț"
        >
          <IconDotsVertical size={20} />
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown>
        {canEdit && (
          <>
            <Menu.Item leftSection={<IconPencil size={16} />} onClick={onEdit}>
              Modifică anunțul
            </Menu.Item>

            <Menu.Item
              leftSection={
                isActive ? <IconEyeOff size={16} /> : <IconEye size={16} />
              }
              onClick={onToggleActive}
            >
              {isActive ? "Dezactivează anunțul" : "Reactivează anunțul"}
            </Menu.Item>

            <Menu.Divider />
          </>
        )}

        {isModeration && (
          <Menu.Label>
            <Group gap={6} wrap="nowrap">
              <IconShieldCheck size={14} />
              Administrator
            </Group>
          </Menu.Label>
        )}

        <Menu.Item
          color="red"
          leftSection={<IconTrash size={16} />}
          onClick={onDelete}
        >
          Șterge anunțul
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};

export default AdActionsMenu;
