import { useAdminActions } from "@/hooks/admin/useAdminActions";
import useAdminActionsParams from "@/hooks/admin/useAdminActionsParams";
import useCurrentUserId from "@/hooks/auth/useCurrentUserId";
import { ADMIN_ACTION_TYPES, type AdminActionType } from "@/types/admin.type";
import { actionsCountLabel, ADMIN_ACTION_META } from "@/utils/adminAction.util";
import {
  Badge,
  Box,
  CloseButton,
  Flex,
  Group,
  Pagination,
  Select,
  Skeleton,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useDebouncedCallback } from "@mantine/hooks";
import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import RequestErrorAlert from "@/components/ui/feedback/RequestErrorAlert";
import EmptyResults from "@/components/ui/feedback/EmptyResults";
import AdminActionsTable from "./components/AdminActionsTable";
import AdminActionCard from "./components/AdminActionCard";

const ACTION_OPTIONS = ADMIN_ACTION_TYPES.map((type) => ({
  value: type,
  label: ADMIN_ACTION_META[type].label,
}));

const AdminActions = () => {
  const currentUserId = useCurrentUserId();
  const { params, setParams } = useAdminActionsParams();
  const { data, isLoading, isRefreshing, error, refetch } =
    useAdminActions(params);

  const [search, setSearch] = useState(params.search);

  const applySearch = useDebouncedCallback((value: string) => {
    setParams({ ...params, search: value.trim(), page: 1 });
  }, 300);

  const hasFilters = Boolean(
    params.search || params.action || params.targetUserId,
  );

  return (
    <Stack gap="lg">
      <Stack gap={2}>
        <Title order={1} size="h3">
          Istoric acțiuni
        </Title>
      </Stack>

      <Flex
        direction={{ base: "column", sm: "row" }}
        align={{ base: "stretch", sm: "center" }}
        gap="md"
      >
        <TextInput
          aria-label="Caută în istoric"
          placeholder="Caută după utilizator, anunț sau admin"
          leftSection={<IconSearch size={18} />}
          maxLength={100}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            applySearch(e.currentTarget.value);
          }}
          style={{ flex: 1 }}
        />
        <Select
          aria-label="Filtrează după acțiune"
          placeholder="Toate acțiunile"
          data={ACTION_OPTIONS}
          value={params.action}
          onChange={(value) =>
            setParams({
              ...params,
              action: value as AdminActionType | null,
              page: 1,
            })
          }
          clearable
          w={{ base: "100%", sm: 220 }}
        />
      </Flex>

      {params.targetUserId && data && (
        <Group gap="xs">
          <Text size="sm" c="dimmed">
            Filtrat după utilizator:
          </Text>
          <Badge
            variant="light"
            size="lg"
            radius="sm"
            tt="none"
            pr={4}
            rightSection={
              <CloseButton
                size="xs"
                variant="transparent"
                aria-label="Elimină filtrul"
                onClick={() =>
                  setParams({ ...params, targetUserId: null, page: 1 })
                }
              />
            }
          >
            {data.target_user?.name ?? "Utilizator inexistent"}
          </Badge>
        </Group>
      )}

      {isLoading &&
        Array.from({ length: 10 }, (_, index) => (
          <Skeleton key={index} height={60} radius="md" />
        ))}

      {error && (
        <RequestErrorAlert message={error} onRetry={() => void refetch()} />
      )}

      {!error && data?.items.length === 0 && (
        <EmptyResults
          title={hasFilters ? "Nicio acțiune găsită" : "Nicio acțiune încă"}
          message={
            hasFilters
              ? "Încearcă altă căutare sau alt filtru."
              : "Aici vor apărea acțiunile făcute de administratori."
          }
        />
      )}

      {!error && data && data.items.length > 0 && (
        <Stack
          gap="sm"
          opacity={isRefreshing ? 0.6 : 1}
          style={{ transition: "opacity 150ms ease" }}
        >
          <Box visibleFrom="sm">
            <AdminActionsTable
              items={data.items}
              currentUserId={currentUserId}
            />
          </Box>

          <Stack gap="sm" hiddenFrom="sm">
            {data.items.map((item) => (
              <AdminActionCard
                key={item.id}
                item={item}
                isSelf={
                  item.actor_id !== null && item.actor_id === currentUserId
                }
              />
            ))}
          </Stack>

          <Group justify="space-between" mt="xs">
            <Text size="xs" c="dimmed">
              {actionsCountLabel(data.total)}
            </Text>
            {data.totalPages > 1 && (
              <Pagination
                total={data.totalPages}
                value={data.page}
                onChange={(page) => setParams({ ...params, page })}
                radius="md"
                size="sm"
              />
            )}
          </Group>
        </Stack>
      )}
    </Stack>
  );
};

export default AdminActions;
