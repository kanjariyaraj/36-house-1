import React, { FC } from 'react';
import { motion } from 'framer-motion';

interface StatisticsCardProps {
    title: string;
    value: string | number;
    icon?: React.ReactNode;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    subtitle?: string;
    color?: 'blue' | 'green' | 'purple' | 'orange' | 'red';
    delay?: number;
}

const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    red: 'from-red-500 to-red-600',
};

const StatisticsCard: FC<StatisticsCardProps> = ({
    title,
    value,
    icon,
    trend,
    subtitle,
    color = 'blue',
    delay = 0,
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow"
        >
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                        {title}
                    </p>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                        {value}
                    </h3>
                    {subtitle && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {subtitle}
                        </p>
                    )}
                    {trend && (
                        <div className="flex items-center gap-1 mt-2">
                            <span
                                className={`text-sm font-semibold ${
                                    trend.isPositive ? 'text-green-600' : 'text-red-600'
                                }`}
                            >
                                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                vs last month
                            </span>
                        </div>
                    )}
                </div>
                {icon && (
                    <div
                        className={`p-3 rounded-lg bg-gradient-to-br ${colorClasses[color]} text-white`}
                    >
                        {icon}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default StatisticsCard;
