"use client";

import { FieldContent, FieldGroup, FieldSet } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { Counter } from "@/constants/counter/counter.schema";
import { useMemo } from "react";
import { Group, Row } from "./components";

export default function ResultDisplay({ counter }: { counter: Counter }) {
  const { MO, SO, SP, GE, ED } = counter.total;

  const total = useMemo(() => {
    let I = 0;
    let II = 0;
    let III = 0;

    for (const [_, value] of Object.entries(counter.total)) {
      I += value.I;
      II += value.II;
      III += value.III;
    }
    return { I, II, III, total: I + II + III };
  }, [counter.total]);

  const totalEDEntry = useMemo(() => ED.I + ED.II + ED.III, [ED]);

  const edOutTotal = useMemo(
    () => Object.values(counter.edOut).reduce((sum, val) => sum + val, 0),
    [counter.edOut],
  );

  return (
    <FieldSet className={"mx-auto w-full lg:max-w-2xl"}>
      <FieldContent className="grid grid-cols-2 gap-4">
        <FieldGroup>
          <Group title={"Total Patients"} footer={total.total}>
            <Row left="Cat I" right={total.I} />
            <Row left="Cat II" right={total.II} />
            <Row left="Cat III" right={total.III} />
          </Group>
          {/**To get Non-ED patients (total - ED patients) */}
          <Group title={"Non-ED Patients"} footer={total.total - totalEDEntry}>
            <Row left={"MO"} right={MO.I + MO.II} />
            <Row left={"M-OPD"} right={MO.III} />
            <Row left={"SO"} right={SO.I + SO.II + SO.III} />
            <Row left={"Speciality"} right={SP.I + SP.II + SP.II} />
            <Separator />
            <Row left={"GE Cat I"} right={GE.I} />
            <Row left={"GE Cat II"} right={GE.II} />
            <Row left={"GE Cat III"} right={GE.III} />
          </Group>
        </FieldGroup>
        {/**ED patients */}
        <FieldGroup>
          <Group title={"ED Entry"} footer={totalEDEntry}>
            <Row left="Cat I" right={ED.I} />
            <Row left="Cat II" right={ED.II} />
            <Row left="Cat III" right={ED.III} />
          </Group>
          <Group title={"ED Out Patient"} footer={edOutTotal}>
            {Object.entries(counter.edOut).map(
              ([key, value]) =>
                value !== 0 && <Row key={key} left={key} right={value} />,
            )}
          </Group>
        </FieldGroup>
      </FieldContent>
    </FieldSet>
  );
}
