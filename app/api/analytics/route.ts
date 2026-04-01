import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Generate mock data directly
    const metrics = [
      { id: 'm1', name: 'Total Users', value: 120000, unit: '', change: 12.5, changeType: 'increase' },
      { id: 'm2', name: 'Active Users', value: 85000, unit: '', change: 8.2, changeType: 'increase' },
      { id: 'm3', name: 'Conversion Rate', value: 3.5, unit: '%', change: 0.3, changeType: 'increase' },
      { id: 'm4', name: 'Churn Rate', value: 1.2, unit: '%', change: -0.1, changeType: 'decrease' },
    ];

    const userBehavior = [
      { date: '2024-01-01', dau: 25000, mau: 85000, retention: 75, sessions: 5000, avgSessionDuration: 180 },
      { date: '2024-01-02', dau: 26000, mau: 86000, retention: 76, sessions: 5200, avgSessionDuration: 185 },
    ];

    const featureAdoption = [
      { featureId: '1', featureName: 'Advanced Search', adoptionRate: 75, change: 5, changeType: 'increase' },
      { featureId: '2', featureName: 'Data Export', adoptionRate: 60, change: 3, changeType: 'increase' },
    ];

    const conversionFunnel = [
      { stage: 'Visited Site', users: 100000 },
      { stage: 'Signed Up', users: 50000 },
      { stage: 'Completed Onboarding', users: 30000 },
      { stage: 'Made First Purchase', users: 10000 },
      { stage: 'Became Active User', users: 8000 },
    ];

    const abTests = [
      {
        id: 'ab1',
        name: 'Homepage CTA Button Color',
        variantA: 'Blue Button',
        variantB: 'Green Button',
        conversionA: 5.2,
        conversionB: 6.1,
        significance: '95%',
        status: 'completed',
        winner: 'Variant B'
      }
    ];

    // Generate KPIs from the data
    const kpis = {
      totalUsers: metrics.find(m => m.name === 'Total Users')?.value || 0,
      activeUsers: metrics.find(m => m.name === 'Active Users')?.value || 0,
      featureAdoption: featureAdoption.reduce((acc, f) => acc + f.adoptionRate, 0) / featureAdoption.length || 0
    };

    const analyticsData = {
      metrics,
      userBehavior,
      featureAdoption,
      conversionFunnel,
      abTests,
      kpis
    };

    return NextResponse.json({
      data: analyticsData,
      success: true,
      message: 'Analytics data retrieved successfully'
    });
  } catch (error) {
    console.error('Analytics API Error:', error);
    return NextResponse.json({
      data: null,
      success: false,
      error: 'Failed to retrieve analytics data'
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

    // For now, just return success without actual update
    return NextResponse.json({ 
      success: true, 
      data: { id, ...updates },
      message: 'Analytics metric updated successfully'
    });
  } catch (error) {
    console.error('Analytics Update Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update analytics data' },
      { status: 500 }
    );
  }
}
