import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import Select from '@/Components/ui/Select';
import InputError from '@/Components/InputError';
import { useState } from 'react';

export default function Index({ settings }) {
    const groups = Object.keys(settings);
    const [activeTab, setActiveTab] = useState(groups[0] || '');

    const groupSettings = settings[activeTab] || [];
    const initialData = {};
    groupSettings.forEach((s) => {
        initialData[s.key] = s.value ?? '';
    });

    const { data, setData, put, processing, errors, isDirty } = useForm(initialData);

    const handleSave = (e) => {
        e.preventDefault();
        put(route('settings.update'), {
            data: { group: activeTab, settings: Object.entries(data).map(([key, value]) => ({ key, value })) },
            preserveState: true,
        });
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        const tabSettings = settings[tab] || [];
        const newData = {};
        tabSettings.forEach((s) => {
            newData[s.key] = s.value ?? '';
        });
        setData(newData);
    };

    const renderField = (setting) => {
        const { key, type, description, value: defaultValue } = setting;

        if (type === 'boolean') {
            const isActive = data[key] === '1' || data[key] === 'true' || data[key] === true || data[key] === 1;
            return (
                <div key={key} className="flex items-center justify-between py-4 border-b last:border-b-0">
                    <div>
                        <Label className="text-sm font-medium capitalize">
                            {key.replace(/[_-]/g, ' ')}
                        </Label>
                        {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
                    </div>
                    <button
                        type="button"
                        onClick={() => setData(key, isActive ? '0' : '1')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isActive ? 'bg-green-500' : 'bg-gray-300'}`}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isActive ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
            );
        }

        if (type === 'select') {
            const options = setting.options || [];
            return (
                <div key={key} className="py-4 border-b last:border-b-0">
                    <Label className="text-sm font-medium capitalize">
                        {key.replace(/[_-]/g, ' ')}
                    </Label>
                    {description && <p className="text-xs text-gray-500 mt-1 mb-2">{description}</p>}
                    <Select value={data[key] || ''} onChange={(e) => setData(key, e.target.value)}>
                        <option value="">Select...</option>
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </Select>
                    <InputError message={errors[key]} />
                </div>
            );
        }

        if (type === 'number') {
            return (
                <div key={key} className="py-4 border-b last:border-b-0">
                    <Label className="text-sm font-medium capitalize">
                        {key.replace(/[_-]/g, ' ')}
                    </Label>
                    {description && <p className="text-xs text-gray-500 mt-1 mb-2">{description}</p>}
                    <Input
                        type="number"
                        value={data[key] || ''}
                        onChange={(e) => setData(key, e.target.value)}
                    />
                    <InputError message={errors[key]} />
                </div>
            );
        }

        if (type === 'textarea') {
            return (
                <div key={key} className="py-4 border-b last:border-b-0">
                    <Label className="text-sm font-medium capitalize">
                        {key.replace(/[_-]/g, ' ')}
                    </Label>
                    {description && <p className="text-xs text-gray-500 mt-1 mb-2">{description}</p>}
                    <textarea
                        className="w-full rounded-md border border-gray-300 p-2 text-sm"
                        rows={3}
                        value={data[key] || ''}
                        onChange={(e) => setData(key, e.target.value)}
                    />
                    <InputError message={errors[key]} />
                </div>
            );
        }

        return (
            <div key={key} className="py-4 border-b last:border-b-0">
                <Label className="text-sm font-medium capitalize">
                    {key.replace(/[_-]/g, ' ')}
                </Label>
                {description && <p className="text-xs text-gray-500 mt-1 mb-2">{description}</p>}
                <Input
                    type="text"
                    value={data[key] || ''}
                    onChange={(e) => setData(key, e.target.value)}
                />
                <InputError message={errors[key]} />
            </div>
        );
    };

    return (
        <AuthenticatedLayout>
            <Head title="Settings" />
            <div className="space-y-6">
                <h1 className="text-2xl font-bold">Settings</h1>

                <div className="flex flex-col lg:flex-row gap-6">
                    <div className="lg:w-56 shrink-0">
                        <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
                            {groups.map((group) => (
                                <button
                                    key={group}
                                    onClick={() => handleTabChange(group)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium text-left whitespace-nowrap transition-colors ${
                                        activeTab === group
                                            ? 'bg-blue-600 text-white'
                                            : 'hover:bg-gray-100 text-gray-700'
                                    }`}
                                >
                                    <span className="capitalize">{group.replace(/[_-]/g, ' ')}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1">
                        <Card>
                            <CardHeader>
                                <CardTitle className="capitalize">
                                    {activeTab.replace(/[_-]/g, ' ')} Settings
                                </CardTitle>
                            </CardHeader>
                            <form onSubmit={handleSave}>
                                <CardContent>
                                    <div className="divide-y divide-gray-100">
                                        {groupSettings.map((setting) => renderField(setting))}
                                    </div>
                                </CardContent>
                                <CardFooter className="flex justify-end">
                                    <Button type="submit" disabled={processing || !isDirty}>
                                        Save Changes
                                    </Button>
                                </CardFooter>
                            </form>
                        </Card>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
