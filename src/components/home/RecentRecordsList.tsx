/** 最近记录列表 */

import React from 'react';
import { Box, Typography, List, ListItem, ListItemIcon, ListItemText, Chip, IconButton } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { usePunchStore } from '../../stores/usePunchStore';
import { formatMoney, formatHours } from '../../utils/formatters';
import { SHIFT_CONFIGS, RECORD_TYPE_LABELS } from '../../utils/constants';
import type { PunchRecord } from '../../models/types';

interface RecentRecordsListProps {
  date: string;
}

const RecentRecordsList: React.FC<RecentRecordsListProps> = ({ date }) => {
  const dayRecords = usePunchStore((s) => s.getDayRecords(date));
  const deleteRecord = usePunchStore((s) => s.deleteRecord);

  if (dayRecords.length === 0) return null;

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
        今日打卡记录
      </Typography>
      <List sx={{ bgcolor: 'white', borderRadius: 2 }}>
        {dayRecords.map((record) => (
          <RecordItem
            key={record.id}
            record={record}
            onDelete={() => deleteRecord(record.id)}
          />
        ))}
      </List>
    </Box>
  );
};

interface RecordItemProps {
  record: PunchRecord;
  onDelete: () => void;
}

const RecordItem: React.FC<RecordItemProps> = ({ record, onDelete }) => {
  const shiftConfig = SHIFT_CONFIGS[record.shift];

  return (
    <ListItem
      sx={{
        borderBottom: '1px solid #f0f0f0',
        '&:last-child': { borderBottom: 'none' },
      }}
      secondaryAction={
        <IconButton edge="end" onClick={onDelete} sx={{ color: '#ccc' }}>
          <DeleteOutlineIcon fontSize="small" />
        </IconButton>
      }
    >
      <ListItemIcon sx={{ minWidth: 40 }}>
        <span style={{ fontSize: '1.2rem' }}>{shiftConfig.icon}</span>
      </ListItemIcon>
      <ListItemText
        primary={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip
              label={RECORD_TYPE_LABELS[record.recordType]}
              size="small"
              sx={{
                fontSize: '0.7rem',
                backgroundColor: shiftConfig.color + '15',
                color: shiftConfig.color,
              }}
            />
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#333' }}>
              {formatMoney(record.calculatedEarnings)}
            </Typography>
          </Box>
        }
        secondary={
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Typography variant="caption" sx={{ color: '#999' }}>
              {formatHours(record.calculatedHours)}
            </Typography>
            <Typography variant="caption" sx={{ color: '#999' }}>
              · {record.startTime}-{record.endTime}
            </Typography>
          </Box>
        }
      />
    </ListItem>
  );
};

export default RecentRecordsList;
