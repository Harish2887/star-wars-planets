import { useEffect, useState } from "react";
import { fetchNameFromUrl } from "../services/planetService";
import Loading from "./ui/Loading";
import { Badge } from "./ui/badge";

const Residents = ({ residentUrls }) => {
    const [residents, setResidents] = useState([]);
    const [resLoading, setResLoading] = useState(false);
    const [resError, setResError] = useState(null);

  useEffect(() => {
    if (!residentUrls || !Array.isArray(residentUrls) || residentUrls.length === 0) {
      setResidents([]);
      return;
    }
    setResLoading(true);
    setResError(null);
    Promise.all(
      residentUrls.slice(0, 10).map((r) => fetchNameFromUrl(r))
    )
      .then(setResidents)
      .catch((err) => setResError(err))
      .finally(() => setResLoading(false));
  }, [residentUrls]);

  if(resLoading) {
    return <Loading loadingTxt="Loading residents..."/>
  }
    return (
        <div>
            <h3 className="text-lg font-semibold">Residents</h3>
            {resError ? (
              <p className="text-red-500">Error loading residents</p>
            ) : residents.length === 0 ? (
              <p>No known residents.</p>
            ) : (
                <div className="flex flex-wrap gap-2 justify-center">
                  {residents.map((r, i) => <Badge variant={i%2==0 ? "" : "secondary"} key={i}>{r}</Badge>)}
                </div>
            )}
          </div>
    );
}
export default Residents;