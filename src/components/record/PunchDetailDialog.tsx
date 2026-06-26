/** 打卡详情对话框 - 展示当日记录 + 打卡入口 */

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Fab,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PunchClockIcon from '@mui/icons-material/PunchClock';
import { usePunchStore } from '../../stores/usePunchStore';
import { formatMoney, formatHours, formatDateChinese } from '../../utils/formatters';
import { SHIFT_CONFIGS, RECORD_TYPE_LABELS } from '../../utils/constants';
import PunchForm from './PunchForm';
import type { PunchRecord } from '../../models/types';

interface PunchDetailDialogProps {
  open: boolean;
  date: string;
  onClose: () => void;
}

const PunchDetailDialog: React.FC<PunchDetailDialogProps> = ({ open, date, onClose }) => {
  const [showPunchForm, setShowPunchForm] = useState(false);
  const dayRecords = usePunchStore((s) => s.getDayRecords(date));
  const deleteRecord = usePunchStore((s) => s.deleteRecord);

  const totalEarnings = dayRecords.reduce((sum, r) => sum + r.calculatedEarnings, 0);
  const totalHours = dayRecords.reduce((sum, r) => sum + r.calculatedHours, 0);

  const handleSave = () => {
    setShowPunchForm(false);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen
      sx={{
        '& .MuiDialog-paper': {
          m: 0,
          borderRadius: 0,
          height: '100%',
          maxHeight: '100%',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 1,
        }}
      >
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {formatDateChinese(date)}
          </Typography>
          {dayRecords.length > 0 && (
            <Typography variant="caption" sx={{ color: '#e65100' }}>
              总收入 {formatMoney(totalEarnings)} · {formatHours(totalHours)}
            </Typography>
          )}
        </Box>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {!showPunchForm ? (
          <Box>
            {/* 当日记录列表 */}
            {dayRecords.length > 0 ? (
              <List sx={{ mb: 2 }}>
                {dayRecords.map((record) => (
                  <RecordListItem
                    key={record.id}
                    record={record}
                    onDelete={() => deleteRecord(record.id)}
                  />
                ))}
              </List>
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="body1" sx={{ color: '#999' }}>
                  今日暂无打卡记录
                </Typography>
                <Typography variant="body2" sx={{ color: '#aaa', mt: 1 }}>
                  点击下方按钮添加工时记录
                </Typography>
              </Box>
            )}

            {/* 添加打卡按钮 */}
            <Fab
              color="warning"
              variant="extended"
              onClick={() => setShowPunchForm(true)}
              sx={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                boxShadow: '0 4px 12px rgba(255,152,0,0.3)',
              }}
            >
              <PunchClockIcon sx={{ mr: 1 }} />
              添加打卡
            </Fab>
          </Box>
        ) : (
          <Box>
            {/* 打卡表单 */}
            <PunchForm date={date} onSave={handleSave} />

            {/* 返回按钮 */}
            <Button
              fullWidth
              variant="outlined"
              onClick={() => setShowPunchForm(false)}
              sx={{ mt: 2 }}
            >
              返回查看记录
            </Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

interface RecordListItemProps {
  record: PunchRecord;
  onDelete: () => void;
}

const RecordListItem: React.FC<RecordListItemProps> = ({ record, onDelete }) => {
  const shiftConfig = SHIFT_CONFIGS[record.shift];

  return (
    <ListItem
      sx={{ borderBottom: '1px solid #f0f0f0' }}
      secondaryAction={
        <IconButton edge="end" onClick={onDelete} size="small" sx={{ color: '#ccc' }}>
          <DeleteOutlineIcon fontSize="small" />
        </IconButton>
      }
    >
      <ListItemIcon sx={{ minWidth: 36 }}>
        <span style={{ fontSize: '1rem' }}>{shiftConfig.icon}</span>
      </ListItemIcon>
      <ListItemText
        primary={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip
              label={RECORD_TYPE_LABELS[record.recordType]}
              size="small"
              sx={{
                fontSize: '0.65rem',
                backgroundColor: shiftConfig.color + '15',
                color: shiftConfig.color,
              }}
            />
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#e65100' }}>
              {formatMoney(record.calculatedEarnings)}
            </Typography>
          </Box>
        }
        secondary={`${formatHours(record.calculatedHours)} · ${record.startTime}-${record.endTime}`}
      />
    </ListItem>
  );
};

export default PunchDetailDialog;
