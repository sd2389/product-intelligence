import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Generate mock roadmap data directly
    const items = [
      {
        id: '1',
        title: 'Mobile App Redesign',
        description: 'Complete redesign of mobile application with new UI/UX',
        priority: 'high',
        status: 'in-progress',
        progress: 65,
        effort: 8,
        businessValue: 90,
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        dependencies: [],
        tags: ['mobile', 'ui', 'ux']
      },
      {
        id: '2',
        title: 'AI-Powered Analytics',
        description: 'Implement machine learning for predictive analytics',
        priority: 'medium',
        status: 'planned',
        progress: 0,
        effort: 12,
        businessValue: 75,
        startDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
        dependencies: ['1'],
        tags: ['ai', 'analytics', 'ml']
      }
    ];

    const releases = [
      {
        id: '1',
        version: '2.1.0',
        name: 'Analytics Enhancement',
        status: 'planned',
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        features: ['New dashboard', 'Advanced filtering', 'Export functionality'],
        progress: 0,
        description: 'Major analytics enhancement release with new dashboard and filtering capabilities'
      }
    ];

    const milestones = [
      {
        id: '1',
        name: 'Q1 2024 Launch',
        description: 'Launch of new product features',
        targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        status: 'upcoming',
        dependencies: [],
        progress: 0
      }
    ];

    const roadmapData = {
      items,
      releases,
      milestones
    };

    return NextResponse.json({
      data: roadmapData,
      success: true,
      message: 'Roadmap data retrieved successfully'
    });
  } catch (error) {
    console.error('Roadmap API Error:', error);
    return NextResponse.json({
      data: null,
      success: false,
      error: 'Failed to retrieve roadmap data'
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (type === 'roadmapItem') {
      // Validate the roadmap item data
      if (!data.title || !data.description) {
        return NextResponse.json({
          data: null,
          success: false,
          error: 'Missing required fields'
        }, { status: 400 });
      }

      const newItem = await dataService.addRoadmapItem(data);
      return NextResponse.json({
        data: newItem,
        success: true,
        message: 'Roadmap item added successfully'
      });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid request type' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Roadmap POST Error:', error);
    return NextResponse.json({
      data: null,
      success: false,
      error: 'Failed to add roadmap item'
    }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { id, updates } = await request.json();

    if (!id || !updates) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const updatedItem = await dataService.updateRoadmapItem(id, updates);
    
    return NextResponse.json({
      success: true,
      data: updatedItem,
      message: 'Roadmap item updated successfully'
    });
  } catch (error) {
    console.error('Roadmap PUT Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update roadmap item' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    await dataService.deleteRoadmapItem(id);
    
    return NextResponse.json({
      success: true,
      message: 'Roadmap item deleted successfully'
    });
  } catch (error) {
    console.error('Roadmap DELETE Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete roadmap item' },
      { status: 500 }
    );
  }
}
