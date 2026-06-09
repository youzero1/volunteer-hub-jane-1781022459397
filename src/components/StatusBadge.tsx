import clsx from 'clsx';
import type { RequestStatus } from '@/types';

type StatusBadgeProps = {
  status: RequestStatus;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        {
          'bg-yellow-100 text-yellow-800': status === 'Pending',
          'bg-blue-100 text-blue-800': status === 'Verified',
          'bg-green-100 text-green-800': status === 'Resolved',
        }
      )}
    >
      <span
        className={clsx('w-1.5 h-1.5 rounded-full mr-1.5', {
          'bg-yellow-500': status === 'Pending',
          'bg-blue-500': status === 'Verified',
          'bg-green-500': status === 'Resolved',
        })}
      />
      {status}
    </span>
  );
}
