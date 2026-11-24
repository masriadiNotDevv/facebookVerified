public class Day84 {
    public static void main(String[] args) {
        int[] angka = {25, 80, 14, 95, 42};
        int max = angka[0]; 
        for (int i = 1; i < angka.length; i++) {
            if (angka[i] > max) {
                max = angka[i]; 
            }
        }

        System.out.println("Angka maksimal dalam array adalah: " + max);
    }
}
