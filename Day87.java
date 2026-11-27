public class Day87 {
    public static void main(String[] args) {
        int[] nilai = {70, 75, 80, 85, 90};

      
        nilai[1] = 88;

      
        for (int i = 0; i < nilai.length; i++) {
            nilai[i] += 5;
        }

       
        int temp = nilai[0];
        nilai[0] = nilai[nilai.length - 1];
        nilai[nilai.length - 1] = temp;

       
        System.out.println("Hasil array setelah manipulasi:");
        for (int i = 0; i < nilai.length; i++) {
            System.out.println("Indeks " + i + ": " + nilai[i]);
        }
    }
}
