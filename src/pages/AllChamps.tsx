import { useEffect, useState } from "react";
import type { Champ } from "../types/Champ";
import apiClient, { baseURL } from "../api/apiClient";
import { toast } from "react-toastify";
import * as Sentry from "@sentry/react";
import { Card, Carousel, Container, Row, Image, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AllChampsPage = () => {
  const [champs, setChamps] = useState<Array<Champ>>([]);
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get("/champions")
      .then((res) => setChamps(res.data))
      .catch((error) => {
        (toast.error("Sikertelen betöltés"), Sentry.captureException(error));
      });
  }, []);

  const createItem = (champ: Champ) => {
    return(
        <Card>
            <Carousel>
                <Carousel.Item>
                    <Image src={`${baseURL}/images/${champ.images[0]}`}/>
                </Carousel.Item>
            </Carousel>
            <Card.Title>{champ.name}</Card.Title>
            <Card.Body>
                <Card.Text>Description: {champ.description} Damage type: {champ.damage_type} Lane: {champ.lane}</Card.Text>
            </Card.Body>
        </Card>
    )
  }

  return (
    <Container>
        <Row>{champs.map(champion => createItem(champion))}</Row>
        <Button onClick={()=> {
            navigate("/newchamp")
        }}>Add champ</Button>
    </Container>
  );
};
export default AllChampsPage;
