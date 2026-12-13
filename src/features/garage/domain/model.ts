import raw from "../data/garage.json";
import { isIconName, type IconName } from "../../../ui/iconNames";

export interface MileageEntry {
  month: string;
  kilometers: number;
}
export interface MaintenanceTask {
  id: string;
  title: string;
  description: string;
  part: string;
  icon: IconName;
  dueKm?: number;
  dueDate?: string;
}
export interface Vehicle {
  id: string;
  name: string;
  edition: string;
  nickname: string;
  plate: string;
  mileage: number;
  artwork: string;
  history: MileageEntry[];
  tasks: MaintenanceTask[];
}
export interface Tip {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
}
interface GarageData {
  referenceDate: string;
  vehicles: Vehicle[];
  tips: Tip[];
}
export const garage: GarageData = {
  ...raw,
  vehicles: raw.vehicles.map((vehicle) => ({
    ...vehicle,
    tasks: vehicle.tasks.map((task) => {
      const { icon } = task;
      if (!isIconName(icon)) {
        throw new Error(
          `Nieznana ikona "${icon}" w czynności "${task.id}" auta "${vehicle.id}".`,
        );
      }
      return { ...task, icon };
    }),
  })),
};

export const formatNumber = (value: number) => value.toLocaleString("pl-PL");
export type Urgency = "overdue" | "soon" | "later";
export interface TaskTiming {
  urgency: Urgency;
  label: string;
}

export function getTaskTiming(
  task: MaintenanceTask,
  mileage: number,
): TaskTiming {
  if (task.dueKm !== undefined) {
    const remaining = task.dueKm - mileage;
    return {
      urgency: remaining < 0 ? "overdue" : remaining <= 1500 ? "soon" : "later",
      label:
        remaining < 0
          ? `${formatNumber(-remaining)} km po terminie`
          : remaining === 0
            ? "Czas na serwis"
            : `Za ${formatNumber(remaining)} km`,
    };
  }
  if (task.dueDate) {
    const days = Math.round(
      (Date.parse(task.dueDate) - Date.parse(garage.referenceDate)) / 86400000,
    );
    return {
      urgency: days < 0 ? "overdue" : days <= 30 ? "soon" : "later",
      label:
        days < 0
          ? `${-days} dni po terminie`
          : days === 0
            ? "Dzisiaj"
            : `Za ${days} dni`,
    };
  }
  return { urgency: "later", label: "Przy okazji" };
}

export function getPendingTasks(
  vehicle: Vehicle,
  completed: readonly string[],
) {
  const rank: Record<Urgency, number> = { overdue: 0, soon: 1, later: 2 };
  return vehicle.tasks
    .filter((task) => !completed.includes(task.id))
    .sort(
      (a, b) =>
        rank[getTaskTiming(a, vehicle.mileage).urgency] -
        rank[getTaskTiming(b, vehicle.mileage).urgency],
    );
}

export function chooseTip(
  tips: readonly Tip[],
  previousId?: string,
): Tip | undefined {
  const alternatives = tips.filter((tip) => tip.id !== previousId);
  const pool = alternatives.length ? alternatives : tips;
  return pool[Math.floor(Math.random() * pool.length)];
}
