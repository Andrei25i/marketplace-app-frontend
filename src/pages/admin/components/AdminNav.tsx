import { Tabs } from "@mantine/core";
import { IconChartBar, IconHistory, IconUsers } from "@tabler/icons-react";
import { useLocation, useNavigate } from "react-router-dom";

const AdminNav = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <Tabs
      value={pathname}
      onChange={(value) => value && navigate(value, { replace: true })}
    >
      <Tabs.List>
        <Tabs.Tab value="/admin/stats" leftSection={<IconChartBar size={16} />}>
          Statistici
        </Tabs.Tab>

        <Tabs.Tab value="/admin/users" leftSection={<IconUsers size={16} />}>
          Utilizatori
        </Tabs.Tab>

        <Tabs.Tab
          value="/admin/actions"
          leftSection={<IconHistory size={16} />}
        >
          Istoric acțiuni
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
};

export default AdminNav;
