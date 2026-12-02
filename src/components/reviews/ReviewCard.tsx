import type { ReviewDTO, ReviewUser } from "@/types/reviews.type";
import { getInitials } from "@/utils/chat.util";
import { formatFullDate, formatRelativeTime } from "@/utils/relativeTime.util";
import {
  Anchor,
  Avatar,
  Card,
  Group,
  Rating,
  Spoiler,
  Stack,
  Text,
} from "@mantine/core";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ReviewCardProps = {
  review: Omit<ReviewDTO, "reviewer">;
  user: ReviewUser;
  actions?: ReactNode;
};

const ReviewCard = ({ review, user, actions }: ReviewCardProps) => {
  return (
    <Card withBorder>
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start" wrap="nowrap">
          <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
            <Avatar size={40} radius="xl" color="primary.2" c="primary.6">
              {getInitials(user)}
            </Avatar>

            <Stack gap={0} style={{ minWidth: 0 }}>
              <Anchor
                component={Link}
                to={`/user/${user.id}`}
                c="inherit"
                underline="hover"
                fw={700}
                size="sm"
                truncate
              >
                {user.first_name} {user.last_name}
              </Anchor>

              <Text size="xs" c="dimmed">
                <span title={formatFullDate(review.created_at)}>
                  {formatRelativeTime(review.created_at)}
                </span>
                {review.is_edited && (
                  <span title={formatFullDate(review.updated_at)}>
                    {" "}
                    · editată
                  </span>
                )}
              </Text>
            </Stack>
          </Group>

          {actions}
        </Group>

        <Rating value={review.rating} readOnly size="sm" color="primary.6" />

        {review.comment && (
          <Spoiler
            maxHeight={120}
            showLabel="Vezi mai mult"
            hideLabel="Vezi mai puțin"
            styles={{
              control: {
                marginTop: 6,
                fontSize: "var(--mantine-font-size-xs)",
              },
            }}
          >
            <Text
              size="sm"
              style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
            >
              {review.comment}
            </Text>
          </Spoiler>
        )}
      </Stack>
    </Card>
  );
};

export default ReviewCard;
