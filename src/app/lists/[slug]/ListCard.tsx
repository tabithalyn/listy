import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getListById } from "@/actions/list.action";

type List = Awaited<ReturnType<typeof getListById>>;

interface ListCardProps {
  list: List;
}

export default function ListCard({ list }:ListCardProps) {
  if (!list) {
    return <div>List data is not available</div>;
  }

  return (
    <Card className="max-w">
      <div className="flex flex-row">
        <div className="basis-2/4">
          <CardHeader>
            <CardTitle className="text-5xl font-bold">
              {list.name}
            </CardTitle>
          </CardHeader>
        </div>
        <div className="basis-2/4 flex flex-col justify-between">
          <CardContent className="mt-8 space-y-3">
            <CardDescription className="text-white">
              {list.description}
            </CardDescription>
          </CardContent>
        </div>
      </div>
    </Card>
  );
}