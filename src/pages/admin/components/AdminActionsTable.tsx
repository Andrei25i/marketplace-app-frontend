import type { AdminActionDTO } from "@/types/admin.type";
import { Paper, Table } from "@mantine/core";
import {
  ActionActor,
  ActionBadge,
  ActionReason,
  ActionTarget,
  ActionTime,
} from "./AdminActionParts";

type AdminActionsTableProps = {
  items: AdminActionDTO[];
  currentUserId: string | null | undefined;
};

const AdminActionsTable = ({
  items,
  currentUserId,
}: AdminActionsTableProps) => (
  <Paper withBorder radius="md" style={{ overflow: "hidden" }}>
    <Table.ScrollContainer minWidth={820}>
      <Table verticalSpacing="sm" horizontalSpacing="md" highlightOnHover>
        <Table.Thead bg="gray.0">
          <Table.Tr>
            <Table.Th w={120}>Când</Table.Th>
            <Table.Th w={180}>Acțiune</Table.Th>
            <Table.Th>Asupra</Table.Th>
            <Table.Th>Motiv</Table.Th>
            <Table.Th w={180}>Admin</Table.Th>
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {items.map((item) => (
            <Table.Tr key={item.id}>
              <Table.Td>
                <ActionTime date={item.created_at} />
              </Table.Td>
              <Table.Td>
                <ActionBadge action={item.action} />
              </Table.Td>
              <Table.Td maw={260}>
                <ActionTarget item={item} />
              </Table.Td>
              <Table.Td maw={280}>
                <ActionReason item={item} />
              </Table.Td>
              <Table.Td>
                <ActionActor
                  item={item}
                  isSelf={
                    item.actor_id !== null && item.actor_id === currentUserId
                  }
                />
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  </Paper>
);

export default AdminActionsTable;
