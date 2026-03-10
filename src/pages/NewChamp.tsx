import { useState } from "react";
import type { Champ } from "../types/Champ";
import { Button } from "react-bootstrap";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import * as Sentry from "@sentry/react";

const NewChampPage = () => {
  const [champ, setChamp] = useState<Champ>({
    name: "",
    role: "",
    lane: "",
    difficulty: 0,
    blue_essence: 0,
    damage_type: "",
    images: [],
    description: "",
  });

  const submit = () => {
    apiClient
      .post("/champions", champ)
      .then(() => {
        toast.success("Sikeres betöltés!");
      })
      .catch((error) => {
        (toast.error("Sikertelen hozzáadás!"), Sentry.captureException(error));
      });
  };

  return (
    <>
      Név:{" "}
      <input
        type="text"
        onChange={(e) => {
          setChamp({ ...champ, name: e.target.value });
        }}
      />
      Role:{" "}
      <input
        type="text"
        onChange={(e) => {
          setChamp({ ...champ, role: e.target.value });
        }}
      />
      Lane:{" "}
      <input
        type="text"
        onChange={(e) => {
          setChamp({ ...champ, lane: e.target.value });
        }}
      />
      Difficulty:{" "}
      <input
        type="text"
        onChange={(e) => {
          setChamp({ ...champ, difficulty: Number(e.target.value) });
        }}
      />
      Blue essence:{" "}
      <input
        type="text"
        onChange={(e) => {
          setChamp({ ...champ, blue_essence: Number(e.target.value) });
        }}
      />
      Damage type:{" "}
      <input
        type="text"
        onChange={(e) => {
          setChamp({ ...champ, damage_type: e.target.value });
        }}
      />
      Kép:{" "}
      <input
        type="text"
        onChange={(e) => {
          setChamp({ ...champ, images: Array(e.target.value) });
        }}
      />
      Leírás:{" "}
      <input
        type="text"
        onChange={(e) => {
          setChamp({ ...champ, description: e.target.value });
        }}
      />
      <Button
        onClick={() => {
          submit();
        }}
      >
        Hozzáadás
      </Button>
    </>
  );
};
export default NewChampPage;
