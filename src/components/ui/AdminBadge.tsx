import { Badge, type BadgeProps } from "@mantine/core";
import { IconShieldCheck } from "@tabler/icons-react";

const AdminBadge = (props: BadgeProps) => {
  return (
    <Badge
      color="yellow"
      variant="light"
      c="yellow.9"
      radius="sm"
      leftSection={<IconShieldCheck size={14} />}
      {...props}
    >
      Administrator
    </Badge>
  );
};
export default AdminBadge;
