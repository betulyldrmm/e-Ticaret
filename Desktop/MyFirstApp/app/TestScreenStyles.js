import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFF0F5', // Lavender Blush - Açık pembe
    },
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#f3b5edff', // Vibrant Pink
    },
    backButton: {
        padding: 8,
    },
    backIcon: {
        fontSize: 24,
        color: '#FFFFFF',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    headerSpacer: {
        width: 40,
    },
    modeSelector: {
        flexDirection: 'row',
        gap: 12,
        padding: 16,
    },
    modeButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#FFB6C1', // Light Pink border
    },
    modeButtonActive: {
        backgroundColor: '#fe7ebeff', // Hot Pink
        borderColor: '#FF1493', // Deep Pink
    },
    modeIcon: {
        fontSize: 20,
    },
    modeText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#C71585', // Medium Violet Red
    },
    modeTextActive: {
        color: '#FFFFFF',
    },
    randomTestContainer: {
        padding: 16,
    },
    randomTestCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFB6C1', // Light Pink
        shadowColor: '#FF69B4',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    randomTestIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#FFE4E1', // Misty Rose
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 3,
        borderColor: '#FF69B4',
    },
    randomIconText: {
        fontSize: 40,
    },
    randomTestTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#C71585', // Medium Violet Red
        marginBottom: 8,
        textAlign: 'center',
    },
    randomTestDesc: {
        fontSize: 14,
        color: '#DB7093', // Pale Violet Red
        textAlign: 'center',
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    statItem: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#E91E63', // Pink
    },
    statLabel: {
        fontSize: 12,
        color: '#FF69B4', // Hot Pink
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: '#ffbfc9ff', // Light Pink
    },
    startButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#f889aeff', // Pink
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 12,
        shadowColor: '#FF1493',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    startButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    startButtonIcon: {
        fontSize: 18,
        color: '#FFFFFF',
    },
    infoCards: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 16,
    },
    infoCard: {
        flex: 1,
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
        backgroundColor: '#FFF0F5', // Lavender Blush
        borderWidth: 1,
        borderColor: '#FFB6C1',
    },
    infoIcon: {
        fontSize: 24,
        marginBottom: 4,
    },
    infoText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#C71585', // Medium Violet Red
        textAlign: 'center',
    },
    seriesListContainer: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#C71585', // Medium Violet Red
        marginBottom: 16,
    },
    columnWrapper: {
        gap: 12,
    },
    seriesCard: {
        flex: 1,
        height: 180,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#FF69B4', // Hot Pink
    },
    seriesImage: {
        width: '100%',
        height: '100%',
    },
    seriesOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 12,
        backgroundColor: 'rgba(255, 105, 180, 0.85)', // Hot Pink with opacity
    },
    seriesTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    questionBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#FFFFFF',
    },
    questionCount: {
        fontSize: 11,
        fontWeight: '600',
        color: '#E91E63', // Pink
    },
    bottomSpacer: {
        height: 20,
    },
});