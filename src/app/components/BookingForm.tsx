import { useState, useEffect } from 'react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Calendar } from '@/app/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/app/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';



export function BookingForm() {
  const [date, setDate] = useState<Date>();
  const [timeSlots , setTimeSlots] = useState<string[]>([]);
  const [time, setTime] = useState('');
  const [studentName, setStudentName] = useState('');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
  if (!date) return;

  fetch(`${import.meta.env.VITE_API_URL}/api/slots?date=${date.toISOString()}`)
    .then(res => res.json())
    .then(data => setTimeSlots(data))
    .catch(() => setTimeSlots([]));
}, [date]);


  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !time || !studentName) {
      return;
    }
    
    setIsSubmitting(true);

try {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/book`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      date: date.toISOString(),
      time,
      studentName,
      reason
    })
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "Booking failed");
  } else {
    alert("Booking successful!");
    setDate(undefined);
    setTime("");
    setStudentName("");
    setReason("");
  }

} catch (err) {
  alert("Server not reachable");
} finally {
  setIsSubmitting(false);
}

  };
  
  const isFormValid = date && time && studentName;
  
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <Label htmlFor="studentName" className="text-slate-700 text-base">
          Your Name
        </Label>
        <Input
          id="studentName"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Enter your full name"
          className="mt-2 h-12 text-base border-slate-200"
          required
        />
      </div>
      
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <Label className="text-slate-700 text-base">Select Date</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full mt-2 h-12 justify-start text-left font-normal border-slate-200 text-base"
            >
              <CalendarIcon className="mr-2 h-5 w-5" />
              {date ? format(date, 'PPP') : <span className="text-slate-400">Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(d) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                d.setHours(0, 0, 0, 0);
                return d < today;
              }}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <Label htmlFor="time" className="text-slate-700 text-base">
          Select Time
        </Label>
        <Select value={time} onValueChange={setTime}>
          <SelectTrigger className="mt-2 h-12 border-slate-200 text-base">
            <SelectValue placeholder="Choose a time slot" />
          </SelectTrigger>
          <SelectContent>
            {timeSlots.map((slot) => (
              <SelectItem key={slot} value={slot} className="text-base py-3">
                {slot}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <Label htmlFor="reason" className="text-slate-700 text-base">
          Reason for Visit <span className="text-slate-400 font-normal">(Optional)</span>
        </Label>
        <Textarea
          id="reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Briefly describe what you'd like to discuss"
          className="mt-2 min-h-[100px] text-base border-slate-200 resize-none"
        />
        <p className="text-xs text-slate-500 mt-2">
          This helps your counselor prepare
        </p>
      </div>
      
      <Button 
        type="submit" 
        disabled={!isFormValid || isSubmitting}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white h-14 text-base rounded-2xl font-medium shadow-lg"
      >
        {isSubmitting ? 'Booking...' : 'Confirm Booking'}
      </Button>
    </form>
  );
}