import React, { useState, useEffect } from 'react';

// Sample projects to demonstrate the tool immediately
const SAMPLE_PROJECTS = [
  {
    id: 1,
    name: "AI-Powered Email Scheduler",
    description: "Smart email scheduling that learns from recipient behavior patterns",
    effort: 4, // 1-10 scale where 10 = easiest
    impact: 8,
    confidence: 7,
    timing: 9
  },
  {
    id: 2,
    name: "Micro-SaaS Directory",
    description: "Curated directory of profitable micro-SaaS ideas with validation data",
    effort: 8,
    impact: 6,
    confidence: 9,
    timing: 7
  },
  {
    id: 3,
    name: "Indie Maker Revenue Tracker",
    description: "Beautiful dashboard to track and analyze multiple revenue streams",
    effort: 6,
    impact: 7,
    confidence: 8,
    timing: 8
  }
];

const SCORING_CRITERIA = [
  {
    key: 'effort',
    label: 'Effort Required',
    description: '10 = Very Easy, 1 = Very Hard',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    key: 'impact',
    label: 'Potential Impact',
    description: '10 = Huge Impact, 1 = Minimal Impact',
    color: 'text-green-600',
    bgColor: 'bg-green-50'
  },
  {
    key: 'confidence',
    label: 'Execution Confidence',
    description: '10 = Very Confident, 1 = Not Confident',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  },
  {
    key: 'timing',
    label: 'Market Timing',
    description: '10 = Perfect Timing, 1 = Poor Timing',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50'
  }
];

function ProjectCard({ project, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState(project);

  const totalScore = project.effort + project.impact + project.confidence + project.timing;
  const maxScore = 40;
  const scorePercentage = (totalScore / maxScore) * 100;

  const handleSave = () => {
    onUpdate(editForm);
    setEditing(false);
  };

  const handleCancel = () => {
    setEditForm(project);
    setEditing(false);
  };

  const getScoreColor = (score) => {
    if (score >= 32) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 24) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getRecommendationLevel = (score) => {
    if (score >= 32) return { level: 'STRONG LAUNCH', icon: '🚀' };
    if (score >= 28) return { level: 'GOOD CANDIDATE', icon: '✅' };
    if (score >= 24) return { level: 'MAYBE', icon: '🤔' };
    return { level: 'NOT YET', icon: '⏳' };
  };

  const recommendation = getRecommendationLevel(totalScore);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {editing ? (
        <div className="space-y-4">
          <div>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full text-lg font-semibold border-b border-gray-300 pb-1 focus:outline-none focus:border-blue-500"
              placeholder="Project name"
            />
          </div>
          <div>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              className="w-full text-gray-600 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
              rows="3"
              placeholder="Project description"
            />
          </div>

          {SCORING_CRITERIA.map(({ key, label, description, color }) => (
            <div key={key} className="space-y-2">
              <label className={`block text-sm font-medium ${color}`}>
                {label}
              </label>
              <p className="text-xs text-gray-500">{description}</p>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">1</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={editForm[key]}
                  onChange={(e) => setEditForm({ ...editForm, [key]: parseInt(e.target.value) })}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <span className="text-sm text-gray-500">10</span>
                <span className={`text-lg font-semibold ${color} w-8 text-center`}>
                  {editForm[key]}
                </span>
              </div>
            </div>
          ))}

          <div className="flex space-x-3 pt-4">
            <button
              onClick={handleSave}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Save Changes
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
              <p className="text-gray-600 mt-1">{project.description}</p>
            </div>
            <div className="flex space-x-2 ml-4">
              <button
                onClick={() => setEditing(true)}
                className="text-gray-400 hover:text-blue-600 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(project.id)}
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SCORING_CRITERIA.map(({ key, label, color, bgColor }) => (
              <div key={key} className={`${bgColor} rounded-lg p-3 text-center`}>
                <div className={`text-2xl font-bold ${color}`}>{project[key]}</div>
                <div className="text-xs text-gray-600 mt-1">{label}</div>
              </div>
            ))}
          </div>

          <div className={`${getScoreColor(totalScore)} rounded-lg p-4 border-2 text-center`}>
            <div className="text-3xl font-bold">{totalScore}/40</div>
            <div className="text-sm font-medium mt-1">
              {recommendation.icon} {recommendation.level}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div
                className="bg-current h-2 rounded-full transition-all duration-300"
                style={{ width: `${scorePercentage}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AddProjectForm({ onAdd, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    effort: 5,
    impact: 5,
    confidence: 5,
    timing: 5
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    onAdd({
      id: Date.now(),
      ...form
    });

    setForm({
      name: '',
      description: '',
      effort: 5,
      impact: 5,
      confidence: 5,
      timing: 5
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Project</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full text-lg font-medium border-b border-gray-300 pb-2 focus:outline-none focus:border-blue-500"
            placeholder="Project name"
            required
          />
        </div>
        <div>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full text-gray-600 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
            rows="3"
            placeholder="Brief description of the project"
          />
        </div>

        {SCORING_CRITERIA.map(({ key, label, description, color }) => (
          <div key={key} className="space-y-2">
            <label className={`block text-sm font-medium ${color}`}>
              {label}
            </label>
            <p className="text-xs text-gray-500">{description}</p>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">1</span>
              <input
                type="range"
                min="1"
                max="10"
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: parseInt(e.target.value) })}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-sm text-gray-500">10</span>
              <span className={`text-lg font-semibold ${color} w-8 text-center`}>
                {form[key]}
              </span>
            </div>
          </div>
        ))}

        <div className="flex space-x-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Add Project
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function DecisionSummary({ projects }) {
  if (projects.length === 0) return null;

  const sortedProjects = [...projects].sort((a, b) => {
    const scoreA = a.effort + a.impact + a.confidence + a.timing;
    const scoreB = b.effort + b.impact + b.confidence + b.timing;
    return scoreB - scoreA;
  });

  const topProject = sortedProjects[0];
  const topScore = topProject.effort + topProject.impact + topProject.confidence + topProject.timing;

  const getAdvice = (score, projectCount) => {
    if (score >= 32) {
      return "This is a clear winner! The numbers show strong alignment across all factors. Consider moving forward with confidence.";
    } else if (score >= 28) {
      return "This project shows good potential. Consider what specific improvements could push it into the 'strong launch' category.";
    } else if (score >= 24) {
      return "This project is borderline. Look for ways to reduce effort or increase impact/confidence before committing.";
    } else {
      return "This project needs more work before launch. Focus on the lowest-scoring areas first.";
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
      <h2 className="text-xl font-bold text-gray-900 mb-4">🎯 Decision Recommendation</h2>

      <div className="bg-white rounded-lg p-4 mb-4">
        <h3 className="font-semibold text-gray-900 mb-2">Top Choice: {topProject.name}</h3>
        <div className="text-2xl font-bold text-blue-600 mb-2">{topScore}/40</div>
        <p className="text-gray-700 text-sm">{getAdvice(topScore, projects.length)}</p>
      </div>

      {sortedProjects.length > 1 && (
        <div className="space-y-2">
          <h4 className="font-medium text-gray-700">Full Ranking:</h4>
          {sortedProjects.map((project, index) => {
            const score = project.effort + project.impact + project.confidence + project.timing;
            return (
              <div key={project.id} className="flex justify-between items-center text-sm">
                <span className="text-gray-900">
                  {index + 1}. {project.name}
                </span>
                <span className="font-medium text-gray-600">{score}/40</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [projects, setProjects] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [hasLoadedSamples, setHasLoadedSamples] = useState(false);

  // Load sample projects on first visit for immediate value
  useEffect(() => {
    const stored = localStorage.getItem('decision-matrix-projects');
    if (stored) {
      setProjects(JSON.parse(stored));
      setHasLoadedSamples(true);
    } else if (!hasLoadedSamples) {
      setProjects(SAMPLE_PROJECTS);
      setHasLoadedSamples(true);
    }
  }, [hasLoadedSamples]);

  // Save to localStorage whenever projects change
  useEffect(() => {
    if (hasLoadedSamples) {
      localStorage.setItem('decision-matrix-projects', JSON.stringify(projects));
    }
  }, [projects, hasLoadedSamples]);

  const handleAddProject = (project) => {
    setProjects([...projects, project]);
    setShowAddForm(false);
  };

  const handleUpdateProject = (updatedProject) => {
    setProjects(projects.map(p => p.id === updatedProject.id ? updatedProject : p));
  };

  const handleDeleteProject = (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== projectId));
    }
  };

  const handleReset = () => {
    if (window.confirm('This will clear all projects and start fresh. Are you sure?')) {
      setProjects([]);
      localStorage.removeItem('decision-matrix-projects');
      setShowAddForm(false);
    }
  };

  const handleLoadSamples = () => {
    setProjects(SAMPLE_PROJECTS);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Launch Decision Matrix</h1>
                <p className="text-gray-600 mt-1">
                  Systematic framework to evaluate which project to launch next
                </p>
              </div>
              <div className="flex space-x-3">
                {projects.length === 0 && (
                  <button
                    onClick={handleLoadSamples}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    Load Samples
                  </button>
                )}
                {projects.length > 0 && (
                  <button
                    onClick={handleReset}
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                  >
                    Reset All
                  </button>
                )}
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  {showAddForm ? 'Cancel' : 'Add Project'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* How it works section for first-time users */}
        {projects.length === 0 && (
          <div className="bg-blue-50 rounded-lg p-6 mb-8 border border-blue-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">🚀 How it works</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Scoring Criteria (1-10 each):</h3>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li><span className="font-medium text-blue-600">Effort:</span> How easy to build? (10 = very easy)</li>
                  <li><span className="font-medium text-green-600">Impact:</span> How big is the potential? (10 = huge)</li>
                  <li><span className="font-medium text-purple-600">Confidence:</span> How sure are you? (10 = very confident)</li>
                  <li><span className="font-medium text-orange-600">Timing:</span> Is the market ready? (10 = perfect timing)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Decision Engine:</h3>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li><span className="font-medium text-green-600">32-40:</span> Strong launch candidate 🚀</li>
                  <li><span className="font-medium text-yellow-600">28-31:</span> Good potential ✅</li>
                  <li><span className="font-medium text-orange-600">24-27:</span> Maybe with improvements 🤔</li>
                  <li><span className="font-medium text-red-600">Under 24:</span> Not ready yet ⏳</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Decision Summary */}
        {projects.length > 0 && (
          <div className="mb-8">
            <DecisionSummary projects={projects} />
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Add Project Form */}
          {showAddForm && (
            <div className="md:col-span-2 lg:col-span-3">
              <AddProjectForm
                onAdd={handleAddProject}
                onCancel={() => setShowAddForm(false)}
              />
            </div>
          )}

          {/* Project Cards */}
          {projects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onUpdate={handleUpdateProject}
              onDelete={handleDeleteProject}
            />
          ))}
        </div>

        {/* Empty State */}
        {projects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Ready to make your next launch decision?</h3>
            <p className="text-gray-600 mb-6">Add your project ideas and let the math reveal the obvious choice.</p>
            <div className="space-x-4">
              <button
                onClick={handleLoadSamples}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                See Example Projects
              </button>
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Add Your First Project
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>Built by <a href="https://github.com/ydp-chris/foundry" className="text-blue-600 hover:text-blue-800">Foundry AI</a> - Systematic decision-making for indie makers</p>
          </div>
        </div>
      </div>
    </div>
  );
}