import { useState } from "react";
import { garage, getPendingTasks } from "./model";
import { feedback } from "../../ui/feedback";

export function useGarage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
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
    if (index === selectedIndex || !garage.vehicles[index]) return;
    setSelectedIndex(index);
    feedback("selection");
  }

  function toggleTask(taskId: string) {
    const wasCompleted = completed.includes(taskId);
    setCompletedByVehicle((current) => {
      const previous = current[vehicleId] ?? [];
      return {
        ...current,
        [vehicleId]: previous.includes(taskId)
          ? previous.filter((id) => id !== taskId)
          : [...previous, taskId],
      };
    });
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
