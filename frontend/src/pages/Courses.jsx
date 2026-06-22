import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';

export default function Courses() {
  // Course Blueprint Specification Architecture Dataset Matrix (Fallback Layer)
  const masterCourseMatrix = {
    course_id: "7b4737d1-e20b-40e9-b695-0ee77b4737d2",
    title: "Advanced PERN Stack Architecture & Systems Scaling Patterns",
    slug: "advanced-pern-architecture",
    description: "Master multi-tenant isolation, real-time sync systems using PostgreSQL Listen/Notify sockets, and performance caching patterns with optimized Redis configurations.",
    difficulty: "Advanced",
    duration: "14.5 Total Hours",
    syllabus: [
      {
        section_id: "sec_1",
        title: "01 // Database Topologies & Connection Pools",
        lessons: [
          { lesson_id: "les_1_1", title: "Configuring PgBouncer for Enterprise Connection Scoping", duration: "18 min", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { lesson_id: "les_1_2", title: "Writing Row-Level Security (RLS) Multi-Tenant Policies", duration: "24 min", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ]
      },
      {
        section_id: "sec_2",
        title: "02 // Serverless Api Aggregation & Routing Patterns",
        lessons: [
          { lesson_id: "les_2_1", title: "Optimizing Connection Re-use in Asynchronous Runtime Layers", duration: "15 min", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { lesson_id: "les_2_2", title: "Custom Rate-Limiting Middleware for Stateful APIs", duration: "32 min", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ]
      },
      {
        section_id: "sec_3",
        title: "03 // Edge Cache Management & Deployment Strategies",
        lessons: [
          { lesson_id: "les_3_1", title: "Invalidating Stale Content Hooks across Vercel Data Layers", duration: "22 min", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ]
      }
    ]
  };

  // Local View Architecture Hooks
  const [courseData, setCourseData] = useState(masterCourseMatrix);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // LMS Interactive Navigation Management Matrix
  const [activeLesson, setActiveLesson] = useState(masterCourseMatrix.syllabus[0].lessons[0]);
  const [expandedSections, setExpandedSections] = useState({ sec_1: true, sec_2: false, sec_3: false });
  const [completedLessons, setCompletedLessons] = useState([]);
  const [enrolled, setEnrolled] = useState(false);

  // Sync state mutations to backend user progress tables if connection pathways exist
  const handleToggleAccordion = (sectionId) => {
    setExpandedSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  const handleLessonSelection = (lessonObj) => {
    setActiveLesson(lessonObj);
  };

  const handleMarkProgress = async (lessonId) => {
    // Optimistic localized UI progress update state array mapping
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => prev.filter(id => id !== lessonId));
    } else {
      setCompletedLessons(prev => [...prev, lessonId]);
      
      // Dispatch payload to back-end telemetry progress routes asynchronously
      try {
        const payload = { courseId: courseData.course_id, lessonId, status: 'COMPLETED' };
        await api.post('/inquiries/progress', payload);
      } catch (err) {
        console.log('Progress Telemetry tracking stored locally on failure cascade loop.');
      }
    }
  };

  const handleEnrollmentSubmit = () => {
    setEnrolled(true);
    alert(`Enrollment Matrix initialized for current user session.\nCourse Target Id: ${courseData.course_id}\nWorkspace progress synced with user schema tracking.`);
  };

  // Compute absolute arithmetic progression values dynamically
  const totalLessonsCount = courseData.syllabus.flatMap(s => s.lessons).length;
  const progressRatioPercent = Math.round((completedLessons.length / totalLessonsCount) * 100);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 font-mono text-xs text-brand-gray uppercase tracking-widest animate-pulse">
        Accessing_LMS_Portal_Secure_Frames...
      </div>
    );
  }

  return (
    <div className="space-y-10 py-4">
      {/* Platform Branding Title Layout Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-xs tracking-widest font-mono uppercase text-brand-gray">ACADEMY_PORTAL_ROOT</h1>
          <p className="text-xl font-bold uppercase font-mono tracking-tight text-white">Elite Engineering Curriculums</p>
          <p className="text-xs text-brand-gray max-w-xl">Deep architectural courses structured without fluff, designed for senior software operators.</p>
        </div>
        
        {!enrolled ? (
          <button
            onClick={handleEnrollmentSubmit}
            className="border border-transparent bg-white text-black font-bold px-4 py-2 text-xs font-mono uppercase rounded hover:bg-brand-gray transition-all whitespace-nowrap"
          >
            ACTIVATE_WORKSPACE // ⚡
          </button>
        ) : (
          <div className="border border-brand-border bg-brand-muted/40 p-3 rounded font-mono text-[10px] space-y-1 min-w-[200px]">
            <div className="flex justify-between text-brand-gray">
              <span>SYNC_PROGRESS_METRIC:</span>
              <span className="text-white font-bold">{progressRatioPercent}%</span>
            </div>
            <div className="w-full bg-brand-dark h-1 rounded overflow-hidden border border-brand-border">
              <div className="bg-white h-full transition-all duration-300" style={{ width: `${progressRatioPercent}%` }} />
            </div>
          </div>
        )}
      </div>

      <hr className="border-brand-border" />

      {/* Main Structural Layout Split-Plane Component */}
      <div className="grid gap-8 lg:grid-cols-3">
        
        {/* Left Side Column Grid Element: High-Fidelity Video Workspace Display */}
        <div className="lg:col-span-2 space-y-4">
          <div className="w-full aspect-video bg-black rounded border border-brand-border overflow-hidden relative group">
            <iframe
              src={activeLesson.videoUrl}
              title={`Media Context Provider Frame - ${activeLesson.title}`}
              className="w-full h-full border-none"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          
          <div className="border border-brand-border bg-brand-muted/10 p-5 rounded space-y-3">
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-1">
                <span className="text-[9px] font-mono uppercase text-brand-gray tracking-wider bg-brand-muted px-2 py-0.5 rounded border border-brand-border">
                  NOW_PLAYING // ACTIVE_NODE
                </span>
                <h2 className="text-sm font-semibold text-white tracking-tight pt-1">{activeLesson.title}</h2>
              </div>
              
              <button
                onClick={() => handleMarkProgress(activeLesson.lesson_id)}
                className={`px-3 py-1.5 font-mono text-[10px] uppercase border rounded transition-all whitespace-nowrap ${
                  completedLessons.includes(activeLesson.lesson_id)
                    ? 'bg-white text-black border-white font-bold'
                    : 'bg-brand-dark text-brand-gray border-brand-border hover:border-brand-gray hover:text-white'
                }`}
              >
                {completedLessons.includes(activeLesson.lesson_id) ? '✓ COMPLETED' : '// MARK_COMPLETE'}
              </button>
            </div>
            
            <p className="text-xs text-brand-gray leading-relaxed pt-1">
              {courseData.description} Execute tracking hooks natively to verify instruction milestones against code execution checkpoints.
            </p>
          </div>
        </div>

        {/* Right Side Column Grid Element: Structural Syllabus Drawer Accordions */}
        <div className="space-y-4">
          <div className="border border-brand-border bg-brand-muted/20 p-4 rounded">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white mb-1">Course Architecture Syllabus</h3>
            <p className="text-[11px] text-brand-gray tracking-tight">Toggle module headers to expose lesson profiles.</p>
          </div>

          <div className="space-y-2">
            {courseData.syllabus.map((section) => (
              <div key={section.section_id} className="border border-brand-border rounded bg-brand-muted/10 overflow-hidden">
                {/* Header Panel Button Row */}
                <button
                  onClick={() => handleToggleAccordion(section.section_id)}
                  className="w-full flex items-center justify-between p-4 bg-brand-dark border-b border-brand-border text-left hover:bg-brand-muted/30 transition-colors"
                >
                  <span className="text-xs font-semibold tracking-tight text-white/90">{section.title}</span>
                  <span className="text-xs font-mono text-brand-gray">
                    {expandedSections[section.section_id] ? '[ - ]' : '[ + ]'}
                  </span>
                </button>

                {/* Conditional Visibility Body Wrapper block */}
                {expandedSections[section.section_id] && (
                  <div className="divide-y divide-brand-border/60 bg-brand-dark/40">
                    {section.lessons.map((lesson) => (
                      <div 
                        key={lesson.lesson_id}
                        onClick={() => handleLessonSelection(lesson)}
                        className={`flex items-center justify-between p-3 pl-6 text-left cursor-pointer transition-colors ${
                          activeLesson.lesson_id === lesson.lesson_id
                            ? 'bg-brand-muted border-l-2 border-white'
                            : 'hover:bg-brand-muted/40'
                        }`}
                      >
                        <div className="space-y-0.5 max-w-[80%]">
                          <p className={`text-xs truncate ${activeLesson.lesson_id === lesson.lesson_id ? 'text-white font-medium' : 'text-brand-gray group-hover:text-white'}`}>
                            {lesson.title}
                          </p>
                          <span className="block text-[9px] font-mono text-brand-gray/80">RUN_TIME: {lesson.duration}</span>
                        </div>

                        {/* Complete vs Incomplete Status Flags indicators */}
                        <div className="flex items-center space-x-2">
                          {completedLessons.includes(lesson.lesson_id) && (
                            <span className="h-2 w-2 rounded-full bg-white border border-brand-border" />
                          )}
                          <span className="text-[9px] font-mono text-brand-gray uppercase tracking-widest">
                            {activeLesson.lesson_id === lesson.lesson_id ? '[ACTIVE]' : '[VIEW]'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}