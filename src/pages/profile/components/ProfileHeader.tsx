import type { PublicUser } from "@/types/auth.type";
import { Avatar, Box, Divider, Flex, Paper, Stack } from "@mantine/core";
import ProfileInfo from "./ProfileInfo";
import type { ReactNode } from "react";
import type { RatingSummary } from "@/types/reviews.type";

type ProfileHeaderProps = {
  user: PublicUser;
  showPrivateDetails?: boolean;
  actions?: ReactNode;
  menu?: ReactNode;
  rating?: RatingSummary;
  reviewsTo: string;
};

const ProfileHeader = ({
  user,
  showPrivateDetails = false,
  actions,
  menu,
  rating,
  reviewsTo,
}: ProfileHeaderProps) => {
  const initials =
    `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase();

  return (
    <Paper withBorder p={{ base: "md", sm: "lg", md: "xl" }} pos="relative">
      {menu && (
        <Box pos="absolute" top={12} right={12}>
          {menu}
        </Box>
      )}

      <Stack
        gap="sm"
        style={{ flex: 1, minWidth: 0 }}
        ta={{ base: "center", sm: "left" }}
      >
        <Flex
          align="center"
          justify={{ base: "center", sm: "flex-start" }}
          direction={{ base: "column", sm: "row" }}
          gap={{ base: "md", sm: "lg" }}
          wrap="nowrap"
        >
          <Avatar
            size={88}
            radius="100%"
            color="primary.2"
            c="primary.6"
            style={{ flexShrink: 0, border: "4px solid white" }}
          >
            {initials}
          </Avatar>

          <ProfileInfo
            user={user}
            showPrivateDetails={showPrivateDetails}
            rating={rating}
            reviewsTo={reviewsTo}
          />

          {actions && (
            <Flex visibleFrom="sm" gap="lg" pr={menu ? "xl" : undefined}>
              <Divider orientation="vertical" />

              <Box w={190}>{actions}</Box>
            </Flex>
          )}
        </Flex>

        {actions && (
          <Box hiddenFrom="sm">
            <Divider my="lg" />
            {actions}
          </Box>
        )}
      </Stack>
    </Paper>
  );
};

export default ProfileHeader;
