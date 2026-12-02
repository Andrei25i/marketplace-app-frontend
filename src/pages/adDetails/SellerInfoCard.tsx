import RatingStars from "@/components/ui/feedback/RatingStars";
import type { AdDetailsDTO } from "@/types/ads.type";
import {
  Anchor,
  Avatar,
  Badge,
  Button,
  Card,
  Divider,
  Flex,
  Group,
  Stack,
} from "@mantine/core";
import { IconShoppingBag } from "@tabler/icons-react";
import { Link } from "react-router-dom";

type SellerInfoCardProps = {
  ad: AdDetailsDTO;
};

const SellerInfoCard = ({ ad }: SellerInfoCardProps) => {
  const sellerName = `${ad.user.first_name} ${ad.user.last_name}`;
  const initials =
    `${ad.user.first_name[0]}${ad.user.last_name[0]}`.toUpperCase();
  const profileTo = `/user/${ad.user.id}`;
  const reviewsTo = `${profileTo}/reviews`;

  return (
    <Card withBorder p={{ base: "md", sm: "xl" }} mt="md">
      <Stack gap="md">
        <Flex
          justify="space-between"
          align={{ base: "center", xs: "flex-start" }}
          direction={{ base: "column", xs: "row" }}
          gap="md"
        >
          <Group gap="md" wrap="nowrap">
            <Avatar
              component={Link}
              to={profileTo}
              size={46}
              radius="xl"
              color="primary.2"
              c="primary.6"
              aria-label={`Profilul lui ${sellerName}`}
            >
              {initials}
            </Avatar>

            <Stack gap={2}>
              <Anchor
                component={Link}
                to={profileTo}
                c="inherit"
                underline="hover"
                fw={700}
                size="lg"
              >
                {sellerName}
              </Anchor>

              <Anchor
                component={Link}
                to={reviewsTo}
                c="inherit"
                underline="never"
                w="fit-content"
                aria-label={`Vezi recenziile lui ${sellerName}`}
              >
                <RatingStars
                  score={ad.user.rating.average}
                  reviewCount={ad.user.rating.count}
                />
              </Anchor>
            </Stack>
          </Group>

          <Badge
            variant="light"
            color="primary.2"
            c="primary.6"
            radius="sm"
            size="sm"
            leftSection={<IconShoppingBag size={14} />}
          >
            Vânzător
          </Badge>
        </Flex>

        <Divider />

        <Button
          component={Link}
          to={`/user/${ad.user.id}/ads`}
          variant="default"
          fullWidth
        >
          Vezi toate anunțurile
        </Button>
      </Stack>
    </Card>
  );
};

export default SellerInfoCard;
