import { Button } from "./button";
import { Spinner } from "./spinner";

const Loading = ({ loadingTxt = 'Loding' }) => {
  return <Button variant="outline" disabled size="sm">
        <Spinner className="size-6"/>
        {loadingTxt}
      </Button>
}

export default Loading;