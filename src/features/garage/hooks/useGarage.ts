import { useRef, useState } from "react";
import { garage, getPendingTasks } from "../domain/model";
import { feedback } from "../../../ui/feedback";

export function useGarage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedRef = useRef(0);
  const completedRef = useRef<Record<string, string[]>>({});
  const [completedByVehicle, setCompletedByVehicle] = useState<
    Record<string, string[]>
  >({});
  const vehicle = garage.vehicles[selectedIndex];
  if (!vehicle)
    throw new Error(
      "Dane demonstracyjne muszą zawierać przynajmniej jedno auto.",
    );
  const vehicleId = vehicle.id;
  const completed = completedByVehicle[vehicleId] ?? [];
  const pending = getPendingTasks(vehicle, completed);

  function selectVehicle(index: number) {
    if (index === selectedRef.current || !garage.vehicles[index]) return;
    selectedRef.current = index;
    setSelectedIndex(index);
    feedback("selection");
  }

  function toggleTask(taskId: string) {
    const previous = completedRef.current[vehicleId] ?? [];
    const wasCompleted = previous.includes(taskId);
    completedRef.current = {
      ...completedRef.current,
      [vehicleId]: wasCompleted
        ? previous.filter((id) => id !== taskId)
        : [...previous, taskId],
    };
    setCompletedByVehicle(completedRef.current);
    feedback(wasCompleted ? "selection" : "success");
  }

  return {
    vehicle,
    vehicles: garage.vehicles,
    selectedIndex,
    selectVehicle,
    completed,
    pending,
    toggleTask,
  };
}
