import BackButton from "@/components/navigation/BackButton";
import EmptyResults from "@/components/ui/feedback/EmptyResults";
import RequestErrorAlert from "@/components/ui/feedback/RequestErrorAlert";
import { useAdminUsers } from "@/hooks/admin/useAdminUsers";
import useAdminUsersParams from "@/hooks/admin/useAdminUsersParams";
import useCurrentUserId from "@/hooks/auth/useCurrentUserId";
import type { AdminUserDTO, AdminUsersFilter } from "@/types/admin.type";
import {
  Button,
  Center,
  Flex,
  Group,
  Pagination,
  SegmentedControl,
  Skeleton,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";
import { useDebouncedCallback, useDisclosure } from "@mantine/hooks";
import { IconSearch, IconUserPlus } from "@tabler/icons-react";
import { useState } from "react";
import AdminUserRow from "./components/AdminUserRow";
import ChangeRoleModal from "./components/ChangeRoleModal";
import CreateAdminModal from "./components/CreateAdminModal";
import DisableUserModal from "@/components/admin/DisableUserModal";
import EnableUserModal from "./components/EnableUserModal";

const FILTER_OPTIONS: { value: AdminUsersFilter; label: string }[] = [
  { value: "all", label: "Toți" },
  { value: "admin", label: "Administratori" },
  { value: "user", label: "Utilizatori" },
  { value: "disabled", label: "Dezactivați" },
];

type UserAction = "role" | "disable" | "enable";

const AdminUsers = () => {
  const currentUserId = useCurrentUserId();
  const { params, setParams } = useAdminUsersParams();
  const { data, isLoading, isRefreshing, error, refetch } =
    useAdminUsers(params);

  const [search, setSearch] = useState(params.search);
  const [selected, setSelected] = useState<{
    user: AdminUserDTO;
    action: UserAction;
  } | null>(null);
  const [actionOpened, actionModal] = useDisclosure(false);
  const [createOpened, createModal] = useDisclosure(false);

  const isDisabledFilter = params.filter === "disabled";

  const applySearch = useDebouncedCallback((value: string) => {
    setParams({ ...params, search: value.trim(), page: 1 });
  }, 300);

  const handleFilter = (value: string) => {
    setParams({ ...params, filter: value as AdminUsersFilter, page: 1 });
  };

  const openAction = (user: AdminUserDTO, action: UserAction) => {
    setSelected({ user, action });
    actionModal.open();
  };

  return (
    <>
      <BackButton />
      <Stack gap="lg" pb={60} maw={900} mx="auto">
        <Group justify="space-between">
          <Stack gap={2}>
            <Title order={1} size="h3">
              Utilizatori
            </Title>
          </Stack>

          <Button
            leftSection={<IconUserPlus size={18} />}
            onClick={createModal.open}
          >
            Administrator nou
          </Button>
        </Group>

        <Flex
          direction={{ base: "column", sm: "row" }}
          align={{ base: "stretch", sm: "center" }}
          gap="md"
        >
          <TextInput
            aria-label="Caută utilizatori"
            placeholder="Caută după nume sau email"
            leftSection={<IconSearch size={18} />}
            maxLength={100}
            value={search}
            onChange={(e) => {
              setSearch(e.currentTarget.value);
              applySearch(e.currentTarget.value);
            }}
            style={{ flex: 1 }}
          />
          <SegmentedControl
            data={FILTER_OPTIONS}
            value={params.filter}
            onChange={handleFilter}
          />
        </Flex>

        {isLoading &&
          Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} height={86} radius="md" />
          ))}

        {error && (
          <RequestErrorAlert message={error} onRetry={() => void refetch()} />
        )}

        {!error && data?.items.length === 0 && (
          <EmptyResults
            title={
              isDisabledFilter
                ? "Niciun cont dezactivat"
                : "Niciun utilizator găsit"
            }
            message={
              isDisabledFilter && !params.search
                ? "Nu există conturi dezactivate."
                : "Încearcă alt nume, alt email sau alt filtru."
            }
          />
        )}

        {!error && data && data.items.length > 0 && (
          <Stack
            gap="sm"
            opacity={isRefreshing ? 0.6 : 1}
            style={{ transition: "opacity 150ms ease" }}
          >
            {data.items.map((user) => (
              <AdminUserRow
                key={user.id}
                user={user}
                isSelf={user.id === currentUserId}
                onChangeRole={() => openAction(user, "role")}
                onDisable={() => openAction(user, "disable")}
                onEnable={() => openAction(user, "enable")}
              />
            ))}

            {data.totalPages > 1 && (
              <Center mt="md">
                <Pagination
                  total={data.totalPages}
                  value={data.page}
                  onChange={(page) => setParams({ ...params, page })}
                  radius="md"
                  size="sm"
                />
              </Center>
            )}
          </Stack>
        )}
      </Stack>

      {selected?.action === "role" && (
        <ChangeRoleModal
          user={selected.user}
          opened={actionOpened}
          onClose={actionModal.close}
        />
      )}

      {selected?.action === "disable" && (
        <DisableUserModal
          user={selected.user}
          opened={actionOpened}
          onClose={actionModal.close}
        />
      )}

      {selected?.action === "enable" && (
        <EnableUserModal
          user={selected.user}
          opened={actionOpened}
          onClose={actionModal.close}
        />
      )}

      <CreateAdminModal opened={createOpened} onClose={createModal.close} />
    </>
  );
};

export default AdminUsers;
