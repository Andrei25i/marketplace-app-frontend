import AdminBadge from "@/components/ui/AdminBadge";
import type { PublicUser, User } from "@/types/auth.type";
import type { RatingSummary } from "@/types/reviews.type";
import { memberSince } from "@/utils/format.util";
import { formatReviewCount } from "@/utils/review.util";
import {
  Anchor,
  Divider,
  Flex,
  Group,
  Skeleton,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconMail, IconMapPin, IconPhone, IconStar } from "@tabler/icons-react";
import { Link } from "react-router-dom";

type ProfileInfoProps = {
  user: PublicUser;
  showPrivateDetails?: boolean;
  rating?: RatingSummary;
  reviewsTo: string;
};

const isPrivateUser = (user: PublicUser): user is User =>
  "email" in user && "phone_number" in user && "city" in user;

const ProfileInfo = ({
  user,
  showPrivateDetails = false,
  rating,
  reviewsTo,
}: ProfileInfoProps) => {
  const fullName = `${user.first_name} ${user.last_name}`;

  return (
    <Stack gap="sm" style={{ flex: 1, minWidth: 0 }}>
      <Flex
        gap="xs"
        wrap="wrap"
        align="center"
        justify={{ base: "center", sm: "flex-start" }}
      >
        <Title order={1} fz={{ base: 24, sm: 30 }} lh={1.15}>
          {fullName}
        </Title>
        {user.role === "admin" && <AdminBadge />}
      </Flex>

      {showPrivateDetails && isPrivateUser(user) && (
        <Flex
          gap="md"
          wrap="wrap"
          c="dimmed"
          justify={{ base: "center", sm: "flex-start" }}
        >
          <Group gap={6} wrap="nowrap" miw={0}>
            <IconMail size={16} style={{ flexShrink: 0 }} />
            <Text size="sm" truncate>
              {user.email}
            </Text>
          </Group>

          <Group gap={6} wrap="nowrap">
            <IconPhone size={16} />
            <Text size="sm">{user.phone_number}</Text>
          </Group>

          <Group gap={6} wrap="nowrap">
            <IconMapPin size={16} />
            <Text size="sm">{user.city}</Text>
          </Group>
        </Flex>
      )}

      <Flex
        gap="sm"
        wrap="wrap"
        align="center"
        justify={{ base: "center", sm: "flex-start" }}
      >
        {rating ? (
          <Anchor
            component={Link}
            to={reviewsTo}
            c="dark.6"
            underline="hover"
            style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          >
            <IconStar
              size={16}
              fill="currentColor"
              style={{ color: "var(--mantine-color-primary-6)", flexShrink: 0 }}
            />
            {rating.count > 0 ? (
              <Text component="span" fw={600}>
                {rating.average.toFixed(1)}{" "}
                <Text component="span" size="sm" fw={400} c="dimmed">
                  ({formatReviewCount(rating.count)})
                </Text>
              </Text>
            ) : (
              <Text component="span" size="sm" c="dimmed">
                Fără recenzii
              </Text>
            )}
          </Anchor>
        ) : (
          <Skeleton height={20} width={130} radius="sm" />
        )}

        <Divider orientation="vertical" visibleFrom="sm" />

        <Text size="sm" c="dimmed">
          Membru din{" "}
          <Text component="span" inherit fw={600} c="dark.6">
            {memberSince(user.created_at)}
          </Text>
        </Text>
      </Flex>
    </Stack>
  );
};

export default ProfileInfo;
