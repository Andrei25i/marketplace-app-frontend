import useIsAdmin from "@/hooks/auth/useIsAdmin";
import { useAuthStore } from "@/store/useAuthStore";
import { Avatar, Button, Indicator, Menu, Tooltip } from "@mantine/core";
import { Link } from "react-router-dom";
import classes from "./UserAvatar.module.css";
import { IconShieldCheckFilled } from "@tabler/icons-react";

const UserAvatar = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const isAdmin = useIsAdmin();

  if (!isAuthenticated) {
    return (
      <Button variant="outline" color="primary" component={Link} to="/login">
        Log In
      </Button>
    );
  }

  const avatar = (
    <Avatar
      component={Link}
      to="/profile"
      color="primary"
      radius="xl"
      className={isAdmin ? classes.adminAvatar : undefined}
      aria-label={isAdmin ? "Profil (administrator)" : "Profil"}
    >
      {user?.first_name[0]}
      {user?.last_name[0]}
    </Avatar>
  );

  return (
    <Menu trigger="hover" openDelay={100} closeDelay={100} withinPortal>
      {isAdmin ? (
        <Indicator
          inline
          position="bottom-end"
          offset={4}
          size={16}
          color="yellow.5"
          withBorder
          label={
            <Tooltip label="Administrator" withArrow openDelay={300}>
              <IconShieldCheckFilled
                size={10}
                color="var(--mantine-color-dark-7)"
              />
            </Tooltip>
          }
        >
          {avatar}
        </Indicator>
      ) : (
        avatar
      )}
    </Menu>
  );
};

export default UserAvatar;
