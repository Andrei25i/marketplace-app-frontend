import AdminBadge from "@/components/ui/AdminBadge";
import type { AdminUserDTO } from "@/types/admin.type";
import { formatDate, memberSince } from "@/utils/format.util";
import {
  ActionIcon,
  Anchor,
  Avatar,
  Badge,
  Group,
  Menu,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import {
  IconDotsVertical,
  IconHistory,
  IconShieldCheck,
  IconShieldOff,
  IconUserCheck,
  IconUserOff,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

type AdminUserRowProps = {
  user: AdminUserDTO;
  isSelf: boolean;
  onChangeRole: () => void;
  onDisable: () => void;
  onEnable: () => void;
};

const AdminUserRow = ({
  user,
  isSelf,
  onChangeRole,
  onDisable,
  onEnable,
}: AdminUserRowProps) => {
  const isAdmin = user.role === "admin";
  const isDisabled = user.disabled_at !== null;
  const fullName = `${user.first_name} ${user.last_name}`;

  return (
    <Paper withBorder p="sm">
      <Group justify="space-between" wrap="nowrap">
        <Group gap="sm" wrap="nowrap" miw={0}>
          <Avatar color={isDisabled ? "gray.3" : "primary"} radius="xl">
            {user.first_name[0]}
            {user.last_name[0]}
          </Avatar>

          <Stack gap={2} miw={0}>
            <Group gap="xs">
              {isDisabled ? (
                <Text fw={600} size="sm" c="dimmed">
                  {fullName}
                </Text>
              ) : (
                <Anchor
                  component={Link}
                  to={`/user/${user.id}`}
                  c="dark.8"
                  fw={600}
                  size="sm"
                >
                  {fullName}
                </Anchor>
              )}
              {isSelf && (
                <Text span size="sm" c="dimmed">
                  (tu)
                </Text>
              )}
              {isAdmin && <AdminBadge size="sm" />}
              {isDisabled && (
                <Badge
                  color="red"
                  variant="light"
                  radius="sm"
                  size="sm"
                  leftSection={<IconUserOff size={12} />}
                >
                  Dezactivat
                </Badge>
              )}
            </Group>

            <Text size="sm" c="dimmed" truncate>
              {user.email}
            </Text>

            {user.disabled_at ? (
              <Text size="xs" c="red.7" lineClamp={2}>
                Dezactivat pe {formatDate(user.disabled_at)}
                {user.disabled_reason && ` · ${user.disabled_reason}`}
              </Text>
            ) : (
              <Text size="xs" c="dimmed">
                Membru din {memberSince(user.created_at)}
              </Text>
            )}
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
                aria-label={`Acțiuni pentru ${fullName}`}
              >
                <IconDotsVertical size={20} />
              </ActionIcon>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Item
                component={Link}
                to={`/admin/actions?targetUserId=${user.id}`}
                leftSection={<IconHistory size={16} />}
              >
                Istoric acțiuni
              </Menu.Item>
              <Menu.Divider />

              {isDisabled ? (
                <Menu.Item
                  leftSection={<IconUserCheck size={16} />}
                  onClick={onEnable}
                >
                  Reactivează contul
                </Menu.Item>
              ) : (
                <>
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

                  {!isAdmin && (
                    <>
                      <Menu.Divider />
                      <Menu.Item
                        color="red"
                        leftSection={<IconUserOff size={16} />}
                        onClick={onDisable}
                      >
                        Dezactivează contul
                      </Menu.Item>
                    </>
                  )}
                </>
              )}
            </Menu.Dropdown>
          </Menu>
        )}
      </Group>
    </Paper>
  );
};

export default AdminUserRow;
