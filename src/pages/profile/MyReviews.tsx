import BackButton from "@/components/navigation/BackButton";
import useCurrentUserId from "@/hooks/auth/useCurrentUserId";
import usePublicUser from "@/hooks/auth/usePublicUser";
import useReviewParams from "@/hooks/reviews/useReviewParams";
import { Stack, Tabs, Title } from "@mantine/core";
import { IconPencil, IconStar } from "@tabler/icons-react";
import { useSearchParams } from "react-router-dom";
import WrittenReviewsTab from "./components/WrittenReviewsTab";
import ReceivedReviews from "@/components/reviews/ReceivedReviews";

const RECEIVED_TAB = "received";
const WRITTEN_TAB = "written";

const MyReviews = () => {
  const userId = useCurrentUserId();
  const { user } = usePublicUser(userId);
  const { params, setParams } = useReviewParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const tab =
    searchParams.get("tab") === WRITTEN_TAB ? WRITTEN_TAB : RECEIVED_TAB;

  const changeTab = (next: string | null) => {
    setSearchParams(
      (current) => {
        const updated = new URLSearchParams(current);
        if (next === WRITTEN_TAB) updated.set("tab", WRITTEN_TAB);
        else updated.delete("tab");
        return updated;
      },
      { replace: true },
    );
  };

  return (
    <>
      <BackButton />

      <Stack gap="lg" pb={60}>
        <Title order={1} size="h3" mt="md">
          Recenziile mele
        </Title>

        <Tabs value={tab} onChange={changeTab} keepMounted={false}>
          <Tabs.List mb="lg">
            <Tabs.Tab value={RECEIVED_TAB} leftSection={<IconStar size={16} />}>
              Primite
            </Tabs.Tab>
            <Tabs.Tab
              value={WRITTEN_TAB}
              leftSection={<IconPencil size={16} />}
            >
              Scrise de mine
            </Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value={RECEIVED_TAB}>
            {userId && (
              <ReceivedReviews
                sellerId={userId}
                rating={user?.rating ?? null}
                params={params}
                onParamsChange={setParams}
                emptyMessage="Nu ai primit încă nicio recenzie."
              />
            )}
          </Tabs.Panel>

          <Tabs.Panel value={WRITTEN_TAB}>
            <WrittenReviewsTab params={params} onParamsChange={setParams} />
          </Tabs.Panel>
        </Tabs>
      </Stack>
    </>
  );
};

export default MyReviews;
