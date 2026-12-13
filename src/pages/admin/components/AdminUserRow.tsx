import AdminBadge from "@/components/ui/AdminBadge";
import type { AdminUserDTO } from "@/types/admin.type";
import { memberSince } from "@/utils/format.util";
import {
  ActionIcon,
  Anchor,
  Avatar,
  Group,
  Menu,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import {
  IconDotsVertical,
  IconShieldCheck,
  IconShieldOff,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

type AdminUserRowProps = {
  user: AdminUserDTO;
  isSelf: boolean;
  onChangeRole: () => void;
};

const AdminUserRow = ({ user, isSelf, onChangeRole }: AdminUserRowProps) => {
  const isAdmin = user.role === "admin";

  return (
    <Paper withBorder p="sm">
      <Group justify="space-between" wrap="nowrap">
        <Group gap="sm" wrap="nowrap" miw={0}>
          <Avatar color="primary" radius="xl">
            {user.first_name[0]}
            {user.last_name[0]}
          </Avatar>

          <Stack gap={2} miw={0}>
            <Group gap="xs">
              <Anchor
                component={Link}
                to={`/user/${user.id}`}
                c="dark.8"
                fw={600}
                size="sm"
              >
                {user.first_name} {user.last_name}
              </Anchor>
              {isSelf && (
                <Text span size="sm" c="dimmed">
                  (tu)
                </Text>
              )}
              {isAdmin && <AdminBadge size="sm" />}
            </Group>

            <Text size="sm" c="dimmed" truncate>
              {user.email}
            </Text>
            <Text size="xs" c="dimmed">
              Membru din {memberSince(user.created_at)}
            </Text>
          </Stack>
        </Group>

        {!isSelf && (
          <Menu position="bottom-end" shadow="md" width={250} withinPortal>
            <Menu.Target>
              <ActionIcon
                variant="subtle"
                color="gray"
                size="lg"
                radius="xl"
                aria-label={`Acțiuni pentru ${user.first_name} ${user.last_name}`}
              >
                <IconDotsVertical size={20} />
              </ActionIcon>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Item
                color={isAdmin ? "red" : undefined}
                leftSection={
                  isAdmin ? (
                    <IconShieldOff size={16} />
                  ) : (
                    <IconShieldCheck size={16} />
                  )
                }
                onClick={onChangeRole}
              >
                {isAdmin ? "Elimină ca admin" : "Adaugă ca admin"}
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        )}
      </Group>
    </Paper>
  );
};

export default AdminUserRow;
