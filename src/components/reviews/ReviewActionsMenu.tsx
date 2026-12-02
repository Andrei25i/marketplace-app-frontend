import { ActionIcon, Menu } from "@mantine/core";
import { IconDotsVertical, IconPencil, IconTrash } from "@tabler/icons-react";

type ReviewActionsMenuProps = {
  onEdit: () => void;
  onDelete: () => void;
};

const ReviewActionsMenu = ({ onEdit, onDelete }: ReviewActionsMenuProps) => (
  <Menu position="bottom-end" shadow="md" width={180} withinPortal>
    <Menu.Target>
      <ActionIcon
        variant="subtle"
        color="gray"
        radius="xl"
        aria-label="Acțiuni recenzie"
      >
        <IconDotsVertical size={18} />
      </ActionIcon>
    </Menu.Target>

    <Menu.Dropdown>
      <Menu.Item leftSection={<IconPencil size={16} />} onClick={onEdit}>
        Modifică
      </Menu.Item>
      <Menu.Item
        color="red"
        leftSection={<IconTrash size={16} />}
        onClick={onDelete}
      >
        Șterge
      </Menu.Item>
    </Menu.Dropdown>
  </Menu>
);

export default ReviewActionsMenu;
