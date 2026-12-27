import BackButton from "@/components/navigation/BackButton";
import AdminNav from "@/pages/admin/components/AdminNav";
import { Stack } from "@mantine/core";
import { motion } from "motion/react";
import { Outlet, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const { pathname } = useLocation();

  return (
    <Stack gap="lg" pb={60} maw={1000} mx="auto">
      <Stack gap="xs" mb="sm">
        <BackButton mb={0} />
        <AdminNav />
      </Stack>

      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15 }}
      >
        <Outlet />
      </motion.div>
    </Stack>
  );
};

export default AdminLayout;
